# 07 — Reference charts and Expedition revision

↖ [Home](../../README.md) ↖ [Framework](../README.md) ↖ [Framework plans](00_INDEX.md)

**Status:** New generated versions of the standard family, Expedition exterior and narrow cabin charts are ready for review alongside the unchanged coupler detail. Selected Expedition image revisions remain pending; do not regenerate those scenes until the charts are reviewed and approved.

## Purpose

Organize the visual-reference library, establish a coherent train-family design guide and carry the approved continuity corrections into the Expedition prompts before selecting the next image-generation batch.

## Reference folders

Keep the reference library flat within three categories:

- `framework/references/people/` — all face, body, paired-body, wardrobe and personal technical-gear sheets for me and her.
- `framework/references/trains/` — the standard train family, coupling detail, Expedition exterior and Expedition cabin charts.
- `framework/references/etc/` — environmental and other one-off references, including `05-03-03-coastal-cliff.png`.

Do not create category subfolders. The root `framework/references/README.md` is the index; detailed catalogs live in `people.md`, `trains.md` and `etc.md`. Preserve earlier sheets as numbered history, but direct active prompts to the current charts. The superseded `train-family-00.png` and `train-family-01.png`, plus `mini-train-cabin-00.png`, remain archived. `train-family-05.png` is the latest family-chart draft, styled after 01 and 02 and using the exact `me-shadow-00.png` silhouette; it still does not preserve a mathematically shared pixel scale. Keep it provisional until that scale question is resolved. `train-family-03.png` and its SVG remain archived; 00–04 remain historical. `expedition-mini-train-03.png` and `mini-train-cabin-03.png` are the revised Expedition charts.

## Train chart specifications

Use a neutral, product-catalog presentation that makes size and mechanical continuity easy to compare. The standard rail and vehicle undercarriages should feel plausible and consistent, with the track context visible enough to distinguish their gauges. The generated images are saved in the reference folder and linked from the catalog.

### Exterior size chart

The generated four-row by three-view sheet shows **front**, **side** and **rear** views in each row:

1. Micro-freight deliverer
2. Mini-train
3. Standard train and wagon
4. Large carrier

Use the older family sheets for their photorealistic catalog rendering style, not as dimensional authority. Use a flat 1.8 m shadow silhouette instead of a photograph, label the actual vehicle envelopes, and keep the large carrier exactly twice the standard wagon’s length and width, with equal height. Treat the owner’s dimensions as authoritative if rendered pixels differ. The micro pod remains a 0.5 m cube. Every row must show orthographic front, side and rear views of the same vehicle with consistent wheelset orientation. Front and rear cells contain one isolated vehicle, never a connected consist. The large carrier is 20 m × 10 m × 2.5 m and visibly twice as wide as the standard 10 m × 5 m × 2.5 m wagon. The mini commuter is 2 m × 1 m × 2 m; the micro pod is a 0.5 m cube. Do not depict any side-mounted landing, ramp or coupling on standard or large-carrier wagons. Couplers belong at vehicle ends; the large-carrier passenger attachment remains pending the owner’s drawings.

Latest draft: [`train-family-05.png`](../references/trains/train-family-05.png). It uses the exact [`me-shadow-00.png`](../references/people/me-shadow-00.png) silhouette and has corrected end-on wheel orientation, no lateral landing/coupling, and no stray 5 m dimension on the large carrier. Its generated rendering still is not to a shared pixel scale; resolve that before canonizing the family chart.

### Coupler detail

Show a narrow load-bearing mechanical lock and a separate retractable, self-aligning service connector. The secondary connector is protected and nearly flush while uncoupled; when connected it carries data, energy and separate potable/white-water, gray-water and black-water interfaces for standard wagons and large carriers. It is not structural and should not look like a prominent hose bundle.

Generated reference: [`train-coupler-00.png`](../references/trains/train-coupler-00.png).

### Expedition train and cabin

Keep the Expedition consist distinct from the standard family chart: one dark-charcoal enclosed passenger car and exactly two identical open freight wagons. The passenger car is approximately 2.6 m long × 1 m wide × 2 m high, slightly longer than a standard commuter while keeping the same width and height. Its single seat folds into a berth long enough for a tall adult. City mini-trains usually use one fixed seat within the standard 2 m × 1 m × 2 m envelope; this is a common use, not a hard rule. The Expedition car remains independently powered and self-driving like every wagon.

Current references: [`expedition-mini-train-03.png`](../references/trains/expedition-mini-train-03.png) and [`mini-train-cabin-03.png`](../references/trains/mini-train-cabin-03.png).

### Contextual wagon styling

Treat railway bodies as configurable. Standard rails, bogies, chassis and coupling interfaces persist, while the wagon shell and finish respond to use: a bathing or makeup wagon may be vintage, steampunk or Victorian; shopping wagons may be restrained and minimal so merchandise leads. There is no fixed locomotive or wagon style across the world. The Expedition's personal train remains a practical dark-charcoal long-range passenger car with two identical freight wagons; every car has its own motors and autonomous driving controls. Its passenger car is longer than a standard mini-train, with the same 1 m width and 2 m height, so the seat can fold into a nap-length berth.

## Expedition continuity corrections

- **14-01:** Place the Compound roughly 300 metres above the shoreline. Give the personal bedroom hall a protected window wall about 20 metres high, framing the lake/sea and the city. Keep the airport-lounge scale personal through bookshelves, desk, plants and familiar belongings.
- **Cargo mules:** Use exactly two identical cargo mules, the same model and size. Do not add a smaller survey robot or a third unit. Their onboard sensors can survey a waypoint. At the cave terminal, one mule is secured in a freight wagon with its legs folded and restrained; the other is beside me.
- **Backpacks:** Give visible packs a slightly more geometric silhouette with clearer compartments and a few color accents. Use the Black Diamond Creek 50 only as loose inspiration for a modern, structured climbing pack; do not copy logos or exact product details.
- **14-10:** Keep the loved image as-is. Update only its prompt/story wording so the survey activity belongs to one of the two identical cargo mules.
- **14-11–14-13:** Completed spider-cut cave spaces have no utility wiring, pipes or technical tubes. Sparse fiber-optic light and small survey/localization routers are the exceptions. Reach the train from the hybrid cave through a carved corridor and smaller cave-exit portal, not an elevator. Show the outdoor line immediately beyond the portal. Preserve the gear exchange and two-mule arrangement in 14-13.
- **14-18-07:** The sealed diving mask/goggles remain on underwater; only the eyes are visible through the lenses.
- **14-20–14-21:** Add restrained, believable cave mud and mineral silt to boots, gloves, lower clothing and gear. Avoid an excessively filthy or stylized look.
- Keep the previously approved visual choices that are not named here, including the scale of the underwater chamber and the Expedition's established wardrobe progression.

## Work order and generation gate

1. Review and approve the four current train charts in `framework/references/trains/`: standard family (`train-family-05.png`), coupler detail, Expedition exterior and Expedition cabin.
2. After chart approval, finalize the exact affected image list and batch sizes. Candidate scenes include the tall Compound bedroom (14-01), train scenes (14-02, 14-04–14-06, 14-13 and 14-24–14-26), the two-mule and pack scenes (14-04, 14-06–14-08, 14-10 and 14-13–14-14), the constructed-cave sequence (14-11–14-13), underwater mask correction (14-18-07), and muddy far-side scenes (14-20–14-21). Keep 14-10's image unchanged.
3. Generate only the approved Expedition set, inspect it for train/model continuity, mask use, cave infrastructure, readable perspective and pack design, then update the story links and catalog.

No final image count or batch split is set yet; both depend on the reviewed charts and the final image list.

## Narrative suggestion

The route already has a clear preparation, desert, cave, dive, tropical exit and social ending. No additional leg is necessary for this revision. A brief return-home coda after the gathering could later close the emotional loop, but it should remain optional and need not require another image.

## Other reference-chart recommendation

The existing robot ecology atlas already establishes common quadruped utility robots. A separate expedition cargo-mule sheet would still help lock this particular model's front/side/rear silhouette, load frame, belly water tank and folded-leg freight posture. I recommend it only if the train-chart review or the next generations show the two units drifting; it is not a prerequisite for the current prompt revisions.
