# peakst8 Photo Uploads

**A peakst8 product feature.** A host adds as many photos as they like, to an experience's gallery while creating or editing it and to a past experience's photo wall, and watches each one upload. Photos appear as they land, a failed photo can be retried on its own, and the host can keep working while the rest upload.

[Product note](https://peakst8-basecamp.github.io/product-notes/photo-uploads/) · [Technical spec](TECH-SPEC.md) · Status: In QA · Owner: Jithin · updated 18 Dec 2026

## Where this comes from

Hosts upload photos in two places:

- **The experience gallery**, in the create, clone and edit experience forms. These are the photos shown on the experience page before it happens.
- **The photo wall**, on the Photos tab of Manage Experience, after an experience has ended. Athletes find their own photos there with a selfie.

Both worked as one all-or-nothing batch with almost no feedback. This note covers making both behave like uploading to Google Drive. It does not change how athletes find their photos; that part is unchanged.

## 1. The problem

| Who | Today (before this change) | What it costs them |
| --- | --- | --- |
| A host uploading event photos to the photo wall | At most 200 photos per upload. One file that is too large or not an image rejected the whole pick. Nothing appeared until every photo had uploaded, and one failed photo failed them all. | A photographer's set of several hundred photos had to be split by hand and babysat. A failure near the end meant starting again. |
| The same host, after uploading | Smaller preview images were made only when the host pressed a separate "Generate previews" button. | Hosts who missed the button had a slow gallery of full-size originals. |
| The same host, with a large gallery | The whole gallery loaded in one go and was reloaded after every change. | A gallery of several hundred photos was slow to open and to update. |
| A host creating or editing an experience | Gallery photos were picked in a drawer and all uploaded together at the last step, Publish, behind a button spinner. | A long wait with no progress at the moment the host expects to be done; one failed photo failed the publish. |

Source: the behaviour of the product before 18 Dec 2026, read from the code and reproduced locally. We have no count of failed or abandoned uploads; see section 6.

## 2. Who it's for

| | Who | What they're trying to get done | What they need from this |
| --- | --- | --- | --- |
| **Primary** | A host or their photographer with a few hundred photos from a finished experience | Get every photo onto the photo wall in one sitting | No limit, clear progress, and the freedom to do something else meanwhile |
| **Secondary** | A host setting up an experience | Add a gallery without slowing down the rest of the form | Photos that upload in the background while they fill in the details |
| **Not for (yet)** | Athletes uploading their own photos; video | | |

## 3. Why now

Hosts are running larger experiences on peakst8, and a race or tournament produces far more than 200 photos. The photo wall is what brings athletes back after an event, so getting photos up quickly and completely matters more with each larger event. Waiting means more split uploads, more half-filled galleries and more support questions.

## 4. What we're building

1. **Pick or drop any number of photos.** No upper limit. Photos can be dropped anywhere on the Photos tab, or straight onto the gallery in the experience form.
2. **A small upload panel in the corner** shows "Uploading 34 of 300", each photo's state, and what failed and why. It can be collapsed, and it stays with the host as they move around peakst8.
3. **Photos appear while the rest upload.** On the photo wall, finished photos join the gallery in small groups. In the form, each photo shows on its tile straight away with a spinner until it is in.
4. **One bad photo never stops the others.** A photo that is too large or not an image is listed with the reason. A photo that failed to upload can be retried on its own, or all failures at once. The host can cancel what is left.
5. **More can be added at any time**, including while an upload is running. The same photo picked twice is ignored.
6. **Everything after upload is automatic.** On the photo wall, scanning for faces and making smaller previews both start on their own; the "Generate previews" button is gone. The gallery loads a page at a time as the host scrolls.

In the experience form, the host cannot go to the preview until gallery photos have finished uploading, so the preview always shows the real gallery.

### What stays the same

- Originals are uploaded untouched, up to 15MB each.
- An empty photo wall still needs at least 5 photos to start.
- The cover image and sponsor logos in the experience form upload at Publish, as before.
- How athletes find their photos with a selfie.

## 5. Goals and non-goals

**Goals**

1. A host can upload a full event's photos in one go, without splitting them.
2. The host always knows what is uploading, what is done and what failed.
3. A failure costs one retry, not the whole upload.
4. Publishing an experience no longer waits on gallery uploads.

**Non-goals**

- Shrinking photos in the browser before upload. Decided against: originals are kept.
- Spotting the same photo saved under a different file name.
- Resuming an upload after the page is reloaded or the tab is closed. The browser warns before either.
- Athlete uploads, video, albums or ordering photos by hand.

## 6. How we'll know it worked

| Metric | Baseline | Target | When | Source |
| --- | --- | --- | --- | --- |
| Photos per photo wall for experiences with a wall | Not measured | Higher than before, with galleries above 200 photos appearing | 4 weeks after release | Database count per experience |
| Share of picked photos that end up saved | Not measured. **Assumption:** below 100% today because one failure drops the batch | 98% or more | 4 weeks after release | Needs an upload event in analytics (not built) |
| Support questions about photo uploads | Not counted | None about limits or "nothing happened" | 4 weeks after release | Support threads |
| **Guardrail:** time to open the Photos tab on a large gallery | Whole gallery in one load | No slower for small galleries; faster for large ones | At release | Manual check on a 400 photo gallery |

## 7. Key journeys

1. **As a host, I drop 300 photos onto the Photos tab of a finished experience, so that the whole event is on the wall.** Done when the panel counts up, photos appear in the gallery as they land, they turn from "Scanning" to "Ready" on their own, and I can switch tabs or pages without stopping it.
2. **As a host, I see that 5 of my photos failed, so that I can fix just those.** Done when each failure says why, "Retry failed" sends only those, and photos already uploaded are untouched.
3. **As a host creating an experience, I add 20 gallery photos and keep filling in the form, so that I am not waiting.** Done when each photo shows at once, the Preview button waits until all are in, and Publish does not upload them again.
4. **As a host editing an experience, I add photos to the existing gallery.** Done when the old photos stay and the new ones are added in the order picked.

## 8. Scope and phases

| Phase | What ships | Gate to move on |
| --- | --- | --- |
| V1 (built) | Unlimited upload with the panel, retry and cancel on the photo wall; automatic previews; gallery loaded a page at a time; the same upload for the gallery in the create, clone and edit forms | Reviewed, a real publish tested, website and backend released together |
| V2 | Decide on limiting gallery photos to web formats; measure upload completion | A week of real use |
| Later / not planned | Shrinking photos before upload; resuming after a reload; spotting renamed duplicates; cover image and sponsor logos uploading on pick | |

## 9. Risks

| Risk | Likelihood | Impact | What we'll do |
| --- | --- | --- | --- |
| The website and the backend are released separately | Medium | The Photos tab shows only the first 40 photos, or no counts | Release both together |
| A host uploads phone photos in a format browsers cannot show | Medium | Photos upload but do not display | Decide whether to limit the experience gallery to web formats (open question) |
| Very large uploads of full-size originals take a long time on a slow connection | Medium | The host waits, or leaves and loses what was not yet uploaded | The panel shows progress and the browser warns before leaving; revisit shrinking before upload if hosts complain |
| Photos picked in a form that is then abandoned stay in storage | High | A little unused storage | Accept for now; clean up later if it grows |
| Previews for thousands of photos queue up behind each other | Low | Previews appear later than photos | They are made in the background and the gallery works without them |

## 10. Open questions and decisions

| Question | Owner | Due | Decision |
| --- | --- | --- | --- |
| Shrink photos in the browser before upload? | Jithin | 18 Dec 2026 | No. Originals are kept; the smaller preview is made after upload. |
| Should an upload stop when the host leaves Manage Experience? | Jithin | 18 Dec 2026 | No. The upload belongs to the whole app and continues on other pages. |
| Count progress across every upload, or per batch? | Jithin | 18 Dec 2026 | Per batch. A new pick after everything has finished starts its own count. |
| Which form images upload on pick? | Jithin | 18 Dec 2026 | The gallery only. The host cannot open the preview until it has finished. |
| Spot the same photo under a different name? | Jithin | 18 Dec 2026 | Not now. |
| Limit the experience gallery to web image formats? | Jithin | Open | |
| Warn a host who leaves the experience form mid-upload? | Jithin | Open | Today the uploads stop without a warning unless the page is reloaded or closed. |

## 11. Build

| What | Where |
| --- | --- |
| Technical spec | [TECH-SPEC.md](TECH-SPEC.md) |
| Website code | `peakst8-frontend`: the upload queue, the upload panel, the Photos tab, the experience form's gallery |
| Backend code | `peakst8-backend`: previews queued at upload, the paged gallery and its summary |
| Test reports | `feature-check-report.md` and `feature-check-report-photos-tab.md` in `peakst8-frontend` (local files, not committed) |
| Designs | None separate; built in the existing design language |

## Appendix: what was tested

Tested locally on 18 Dec 2026 against a local backend, with uploads going to the staging storage.

- Photo wall: 25 of 26 cases passed, 1 not run. Covered 230 photos in one go with more added midway, failures and retry, cancel, switching tabs and pages, two events, a 375px screen, and non-host access refused.
- Paged gallery: a 405 photo gallery opened with 40 photos and loaded the rest on scroll, with no repeats.
- Experience forms: 25 of 30 cases passed, 5 not run. Not run: a real publish on create and on edit, clone, editing an experience that already has a gallery, and the browser's own leave warning.
