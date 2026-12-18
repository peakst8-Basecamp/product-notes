# Technical spec: Photo Uploads (Drive style upload for the photo wall and the experience gallery)

**Status:** Built and tested locally, not committed or released  
**Repos:** `peakst8-frontend` and `peakst8-backend`  
**Last reviewed:** 18 December 2026  
**Product note:** [README.md](README.md)

## 1. Summary

One upload queue, mounted at the root of the web app, takes every photo a host picks. It uploads straight to storage through a fixed pool of workers and reports each file's state to a floating panel. What happens to a finished file depends on where it was picked:

| Where | After the file is in storage |
| --- | --- |
| Photos tab (photo wall of a past experience) | The URL is saved to the event's gallery in groups of 20. The backend queues face indexing and a preview for each new photo. |
| Experience form gallery (create, clone, edit) | Nothing is saved yet. The form swaps the picked file for its URL, which is sent as `pastEventPhotos` when the experience is published. |

Three rules shape the design:

1. **One file never blocks another.** Validation, upload, retry and cancel are all per file.
2. **The queue outlives the page.** It lives in a provider in the root layout, so moving between tabs and pages does not stop it. Only a reload, closing the tab or logging out ends it.
3. **The server does the follow-up work.** Indexing and previews start from the save request; the client never triggers them separately.

## 2. Shape

```text
Photos tab ───────────────┐                         ┌──► storage (presigned PUT, 10 at a time)
                          ├─► EventPhotoUploadProvider
Experience form gallery ──┘     (root layout)       └──► PhotoUploadPanel (floating, root layout)
                                      │
            HOST_GALLERY files        │        EVENT_FORM files
                  ▼                   │               ▼
POST /face-recognition/event/:id/photos          form value: File ─► URL
(20 URLs per request)                            (sent as pastEventPhotos at publish)
                  │
                  ├─► index job  (faces, one batch run per event)
                  └─► preview job per new photo
```

## 3. The upload queue (frontend)

`components/services/EventPhotoUploadService.tsx`, read through `hooks/useEventPhotoUpload.hook.ts`. Mounted in `app/layout.tsx` inside the auth provider, with `PhotoUploadPanel` as a sibling of the page.

### 3.1 Item

| Field | Meaning |
| --- | --- |
| `id` | Client-side counter |
| `destination` | `EVENT_PHOTO_UPLOAD_DESTINATION`: `HOST_GALLERY` or `EVENT_FORM` |
| `scope` | Groups files picked for the same place: the event id for a photo wall; a fixed key for the experience form |
| `file` | The picked `File` |
| `status` | `EVENT_PHOTO_UPLOAD_STATUS`: `QUEUED`, `UPLOADING`, `UPLOADED`, `FAILED`, `CANCELLED` |
| `error` | Reason shown to the host, or `null` |
| `isRetryable` | `false` for a file that can never upload (not an image, over the size limit) |
| `uploadedUrl` | Set once the bytes are in storage, so a retry never uploads twice |
| `isRegistered` | `true` when nothing is left to do: saved to the gallery, or, for a form file, in storage |

A ref holds the list the workers read; React state mirrors it for the UI.

### 3.2 Adding files

`addFiles(destination, scope, files)` returns the files it queued.

- **Duplicates:** a file with the same name, size and last-modified time as one already active or uploaded in the same destination and scope is skipped, with a toast giving the count. A failed or cancelled file can be picked again.
- **Validation:** `getImageFileError(file, 15)`: the type must start with `image/` and the size must be at most 15MB. A file that fails becomes a `FAILED`, non-retryable row with the reason; it is not returned.
- **Batches:** a pick made while nothing is unfinished starts a new batch: finished rows are dropped (retryable failures are kept), so the panel counts only the new files. A pick made mid-upload joins the batch in flight.

### 3.3 Workers

- A pool of `EVENT_PHOTO_UPLOAD_CONCURRENCY` (10). Each worker takes the next `QUEUED` item as soon as one finishes; there are no waves.
- Upload is `uploadToS3(file, S3_UPLOAD_TYPE.EVENT, signal)`: `GET /file/get-pre-signed-url`, then a `PUT` to the presigned URL. Each item has its own `AbortController`. A cancelled request is not reported as an error.
- A failed upload becomes `FAILED`, retryable, "Upload failed".

### 3.4 Saving to the gallery (`HOST_GALLERY` only)

- Uploaded items wait in an unsaved list. A save runs when it holds `EVENT_PHOTO_REGISTER_BATCH_SIZE` (20) items, or when no file is still queued or uploading.
- One save is one event: the next group is the first event's files, up to 20, sent to `POST /face-recognition/event/:eventId/photos`. One save runs at a time.
- On success the items are marked `isRegistered`, the last-save time is recorded, and the gallery summary query is invalidated.
- On failure the items become `FAILED`, retryable, "Uploaded, but could not be added to the gallery". Because `uploadedUrl` is kept, a retry repeats only the save.

`EVENT_FORM` items skip all of this and are marked `isRegistered` when the upload lands.

### 3.5 Actions

| Action | Effect |
| --- | --- |
| `retry(id)` / `retryFailed()` | Retryable failures go back to `QUEUED` |
| `cancelAll()` | Queued and uploading items become `CANCELLED`, requests are aborted, and whatever already reached storage is still saved |
| `remove(ids)` | Aborts those uploads and drops the rows (used by the experience form) |
| `dismiss()` | Clears the list; ignored while anything is unfinished |

### 3.6 Lifetime

- While anything is unfinished, a `beforeunload` handler makes the browser ask before a reload or close.
- `AuthService` exposes `subscribeToLogout`; the provider resets the queue on logout and aborts requests in flight.
- Nothing is stored between page loads.

### 3.7 The panel

`components/event/adminPanel/PhotoUploadPanel.tsx`: fixed bottom right, a full-width bar on small screens.

- Headline: "Uploading X of Y", then "Adding photos to the gallery…" while the last save runs, then "N photos uploaded, M failed, K cancelled".
- Progress bar, collapse, close (only when idle), "Retry failed (n)", and Cancel with an inline confirmation.
- At most `EVENT_PHOTO_UPLOAD_PANEL_MAX_ROWS` (60) rows are rendered, ordered failed, uploading, queued, uploaded, cancelled, followed by "and N more".
- Its bottom offset reads the CSS variable `--upload-panel-offset`, which a page with its own fixed bottom bar sets (`hooks/useUploadPanelOffset.hook.ts`).

## 4. Photos tab

`components/event/adminPanel/ExperiencePhotosTab.tsx`.

- The 200 photo limit and the "Generate previews" button are removed. The upload button stays enabled during an upload.
- The whole tab is a drop target, except while featured photos are being selected.
- The first-upload rule stays: an empty gallery with nothing queued needs at least 5 photos.

### 4.1 Reading the gallery

Two queries in `hooks/faceRecognition.hooks.ts`:

| Hook | Request | Notes |
| --- | --- | --- |
| `useEventPhotosSummary(eventId, previewPollDeadline)` | `GET /face-recognition/event/:eventId/photos/summary` | Polled every 10s while photos are scanning, or while previews are outstanding within 30 minutes of the last save in this session. When a response differs from the cached one, the pages query is invalidated. |
| `useEventPhotosPages(eventId)` | `GET /face-recognition/event/:eventId/photos?offset=&limit=40` | Infinite query. A sentinel below the grid fetches the next page 600px before it is reached. Photos repeated across pages are dropped by id. |

Counts, the featured count and the picker's pre-selection come from the summary, because featured photos may be on pages not loaded yet.

## 5. Experience form gallery

Used by create, clone and edit through the shared `components/new-event-v2/EventDetailSection.tsx`.

### 5.1 Keeping the form and the queue in step

`hooks/useEventFormGalleryUpload.hook.ts`, called once in `EventDetailSection` (the media section unmounts when its card is collapsed, so it cannot own this).

The form field `galleryImages` is a list of `{ image: File | string }`. The rule: **a `File` in the form means "not uploaded yet"**.

- **Add:** `addGalleryFiles(files)` hands the files to the queue and adds a tile for each one it accepted.
- **Swap:** when an item reaches `UPLOADED`, the entry holding that `File` is replaced with its URL.
- **Restore:** a `File` in the form that this hook did not hand over (a draft restored after a reload) is queued. One the queue turns down is removed from the form.
- **Remove:** deleting a tile removes the entry and, if it is still a file, aborts its upload.
- **Retry:** a retryable failure is retried in place; a cancelled file, or one whose row was cleared from the panel, is queued again.
- **Leave:** when the form unmounts, its rows are removed and their uploads aborted.

### 5.2 UI

`components/new-event-v2/MediaSection.tsx`: the + tile opens a multi-file picker (`accept="image/*"`), and the gallery block is a drop target. A tile still held as a file shows a spinner, or "Upload failed" / "Not uploaded" with Retry. `AddSponsorDrawer.tsx` is now sponsor only.

### 5.3 Blocking the preview

- `components/new-event-v2/EventCreationProgress.tsx`: both submit buttons are disabled and read "Uploading photos…" while a form upload is queued or running.
- `hooks/useNewEventForm.hook.ts`: the form schema fails `galleryImages` while any entry is a `File`, which also covers a failed photo and an Enter-key submit.

### 5.4 Publish

Unchanged. `buildPublishPayload` in `context/EventPreviewContext.tsx` still calls `uploadImageIfFile` on each gallery entry, which now returns the URL without uploading. The cover image and sponsor logos are still uploaded there.

## 6. API

All under `/face-recognition`, host only (`requiredRBAC(['HOST'])`, and the host must be attached to the event).

### 6.1 `POST /event/:eventId/photos`

Body: `{ photoUrls: string[] }`, at most 500. Safe to repeat: URLs already recorded are skipped.

Changed: after recording the photos and queuing the index job, it queues one preview job per photo it added or revived. A failure to queue previews is logged and does not fail the request.

Response (unchanged): `addedCount`, `skippedCount`, `totalPhotos`, `indexedPhotos`, `pendingPhotos`, `failedPhotos`.

### 6.2 `GET /event/:eventId/photos?offset=0&limit=40` (changed shape)

| Query | Rule |
| --- | --- |
| `offset` | Integer, 0 or more, default 0 |
| `limit` | Integer, 1 to 100, default 40. Over 100 is a 400 |

```json
{ "photos": [{ "id": "…", "url": "…", "previewUrl": "…", "indexStatus": "INDEXED", "isFeatured": false }], "nextOffset": 40 }
```

Order: featured first, then oldest first, then id. `nextOffset` is `null` on the last page; the server reads one extra row to know. Photos waiting to be deleted are left out.

Before: the whole gallery plus the counts in one response.

### 6.3 `GET /event/:eventId/photos/summary` (new)

```json
{
  "totalPhotos": 443, "indexedPhotos": 443, "pendingPhotos": 0, "failedPhotos": 0,
  "previewedPhotos": 442, "featuredPhotoIds": ["…"], "photoWallNotifiedAt": null
}
```

### 6.4 `PUT /event/:eventId/photos/featured` (changed response)

Now returns the summary instead of the whole gallery.

### 6.5 `POST /event/:eventId/photo-previews`

Kept as a backfill for galleries uploaded before this change. The website no longer calls it.

## 7. Backend jobs

- **Indexing:** unchanged. One job per save request; batches are run one at a time per event.
- **Previews:** `addEventPhotoPreviewJobs`, job id = photo id, so the same photo is never queued twice at once. The worker skips a photo that already has a preview. Queued at upload (new) and again after indexing (kept as a second attempt). A photo whose indexing fails now still gets a preview.

## 8. Data

No schema change and no migration. `event_photo` rows are written as before; `previewUrl` is filled by the preview worker.

Repository changes: `addEventPhotos` also returns the ids it added; `findEventPhotosPage` replaces the full read; `findFeaturedEventPhotoIds` is new.

## 9. Constants

| Constant | Value | Where |
| --- | --- | --- |
| `EVENT_PHOTO_UPLOAD_CONCURRENCY` | 10 | frontend |
| `EVENT_PHOTO_REGISTER_BATCH_SIZE` | 20 | frontend |
| `MAX_EVENT_PHOTO_SIZE_MB` | 15 | frontend |
| `EVENT_PHOTO_GALLERY_PAGE_SIZE` | 40 | frontend |
| `EVENT_PHOTO_INDEXING_POLL_MS` | 10,000 | frontend |
| `EVENT_PHOTO_PREVIEW_POLL_WINDOW_MS` | 30 minutes | frontend |
| `EVENT_PHOTO_UPLOAD_PANEL_MAX_ROWS` | 60 | frontend |
| `EVENT_PHOTO_PAGE_SIZE_DEFAULT` / `_MAX` | 40 / 100 | backend |
| `EVENT_PHOTO_BULK_UPLOAD_MAX` | 500 URLs per request | backend |

## 10. Release

- **Release the backend and the website together.** `GET …/photos` and `PUT …/photos/featured` changed shape. An old website on the new backend shows only the first 40 photos and no counts; a new website on the old backend gets no summary.
- No new environment variable, no migration, no backfill.

## 11. Tested and not tested

Local run on 18 December 2026: local backend, Postgres and Redis; uploads to the staging bucket; real face indexing.

| Area | Result |
| --- | --- |
| Photo wall upload | 25 pass, 1 not run. 230 photos plus 10 added midway reached 265 rows; non-host 403, logged out 401; failure, retry (no second upload), cancel, tab and page changes, two events, mobile width |
| Upload continues across pages | 50 slowed uploads started on the Photos tab finished on the profile page; 3 save requests |
| Paged gallery | 405 photos: one summary and one page request on open, then pages on scroll, no repeats; `limit=500` returns 400; featured save moves the picks to the front |
| Experience forms | 25 pass, 5 not run. 30 photos on create, drop, add midway, invalid files, failure and retries, cancel, delete mid-upload, collapsed card, draft restore after reload, preview data holding URLs only, mobile width |

Not tested: a real publish on create and on edit; clone; editing an experience that already has gallery photos; a gallery of several thousand photos; logout during an upload; the browser's own leave prompt.

## 12. Open technical questions

1. **Image formats.** The check is `image/*`, so HEIC is accepted and will not display in most browsers. Limit by type, or convert on the server?
2. **Orphaned files.** Form photos removed before publish, and photos from abandoned forms, stay in storage. Add a cleanup, or accept?
3. **Leaving the form mid-upload** inside the app stops the uploads without a prompt. Add the form's own leave confirmation?
4. **Offset paging while uploading.** New photos are added at the end (oldest first), so loaded pages stay valid; a photo becoming featured reorders the list and re-reads the pages. Acceptable at current sizes; move to a cursor if galleries grow past a few thousand.
5. **Analytics.** There is no event for upload started, finished or failed, so completion cannot be measured yet.
