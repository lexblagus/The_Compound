# Train references

↖ [Home](../../README.md) ↖ [Visual references](README.md) ← Trains → [Other references](etc.md)

**Governing guidance:** [Transportation](../specs/06_TRANSPORTATION.md).

These are the current canonical train charts. Earlier generations remain in the [trains folder](trains/) and are cataloged in the [train generation history](trains/README.md).

## Standard train family

[![Four autonomous railway vehicle classes in front, side and rear views, with a personal shadow scale figure and labeled dimensions.](trains/train-family-06.png)](trains/train-family-06.png)

[train-family-06.png](trains/train-family-06.png) is the canonical visual family chart. It uses the featureless [me-shadow-01](people/me-shadow-01.png) silhouette derived from me-body-08 as its 1.8 m scale figure. The labeled envelopes are authoritative: a 0.5 m micro-freight cube, a 2 m × 1 m × 2 m city mini-train, a 10 m × 5 m × 2.5 m standard wagon, and a 20 m × 10 m × 2.5 m large carrier. The large carrier is twice as long and wide as the standard wagon, with the same height. Rendered pixels do not establish a mathematically exact shared scale; use the written dimensions as engineering authority. This appearance chart does not define rail gauges or transfer geometry; use the hybrid rail layout and transfer illustration below. Front and rear cells are end-on with edge-on wheelsets; side cells show wheel faces in true side elevation.

## Hybrid rail layout and moving transfer

[![Top-view hybrid rail layout with centerlines A–H and the micro, mini, standard-module and large-carrier rail pairs.](trains/hybrid-rail-layout-00.png)](trains/hybrid-rail-layout-00.png)

The [hybrid rail-centerline diagram](trains/hybrid-rail-layout-00.png) is the dimensional authority for the A–H layout: the full A–H span is 10.00 m, standard module tracks are 4.75 m gauge, and the mini-train groups are 0.70 m gauge. The [train-family-06 chart](trains/train-family-06.png) remains the appearance and vehicle-envelope reference.

[![A mini-train crossing a retractable transfer ramp into a large carrier receiving deck.](trains/train-transfer-00.png)](trains/train-transfer-00.png)

[train-transfer-00.png](trains/train-transfer-00.png) is an illustrative ramp-transfer concept. It shows a mini-train approaching a receiving deck across a supported ramp bridge. Use the written interlocks, speed limits and track dimensions in [Transportation](../specs/06_TRANSPORTATION.md) as authority; the generated scene is not a dimensional drawing.

## Expedition train exterior

| Side elevation · 05 | Front and rear end elevations · 06 |
|---|---|
| [![Dark-charcoal Expedition mini-train in side elevation: passenger car, gear wagon, and mule wagon.](trains/expedition-mini-train-05.png)](trains/expedition-mini-train-05.png) | [![Front and rear end elevations of the Expedition passenger car, each with a 1.8 m shadow scale figure.](trains/expedition-mini-train-06.png)](trains/expedition-mini-train-06.png) |

The paired charts establish the recurring dark-charcoal Expedition consist and its passenger-car envelope. Chart 05 shows one enclosed passenger car followed by two matching open freight wagons. The first freight wagon is the variable gear carrier; the second is the mule carrier. All three cars are independently motorized and autonomous.

The passenger car is 3.0 m long × 1.5 m wide × 2.0 m high, with the same shell shown from both ends in chart 06. Use cabin charts 29 and 31 for its interior and view-specific details. The two freight wagons share the standard mini-train freight envelope and running gear, but carry different roles. The gear wagon's load changes with the expedition stage; the chart's secured equipment is illustrative, not a fixed inventory. In transit, the mule wagon can carry the two identical mules with their legs folded and restrained. When the mules are deployed, it can carry one or be empty. The expedition still has exactly two matching mules.

Exterior chart 04 remains in the history as the earlier consist study; its passenger-car proportions predate the approved wider cabin. The Expedition configuration does not redefine the standard city carrier.

## Expedition cabin

| Cabin 29 · front-left, seat mode | Cabin 31 · rear-right, berth mode |
|---|---|
| [![Front-left isometric cutaway with the seat upright and berth stowed.](trains/mini-train-cabin-29.png)](trains/mini-train-cabin-29.png) | [![Opposite rear-right isometric cutaway with the berth deployed and dashboard at lower right.](trains/mini-train-cabin-31.png)](trains/mini-train-cabin-31.png) |

Cabin 29 and 31 are the canonical paired views of the same Expedition passenger car. Cabin 29 shows the front-left seat-mode view; cabin 31 shows the opposite rear-right berth-mode view, with the dashboard at lower right. They establish a single 3.0 m long × 1.5 m wide × 2.0 m high shell, a clear interior about 2.8 m × 1.3 m, and a 2.3 m × 0.8 m berth. Both long walls have a side-entry door and a full-size operable window. The two sides have different physical cabinets with different contents; do not mirror the entire interior when changing camera angle. The cabin has one seat that folds into the berth, a route/control tablet, one or two short levers, a few tactile buttons, outlets, task lighting and secured storage. A fold-away toilet is used only when the berth is stowed and remains hidden in ordinary views. There is no steering wheel. The finish is modern and technical with enough warmth for long travel, not vintage or Victorian. Earlier cabin generations remain in the [train history](trains/README.md).

## Coupling detail

[![Mechanical rail coupler and its retractable service connector.](trains/train-coupler-00.png)](trains/train-coupler-00.png)

[train-coupler-00.png](trains/train-coupler-00.png) is the canonical visual detail for the compact load-bearing mechanical lock and the secondary retractable, automatically managed service connector. The connector carries data, energy and separate potable/white-water, gray-water and black-water services for standard wagons and large carriers. It retracts into a protected housing when uncoupled and is not a structural link or a set of large hanging hoses. Smaller classes use only the services appropriate to them.

Across train classes, chassis, running gear and mechanical coupling interfaces are standardized within each load class. The wagon shell and finish remain configurable. Shopping carriers may be minimal; bathing or makeup wagons may use vintage, steampunk or Victorian details when the context calls for them.

## Use boundaries

- Use train-family-06 for standard vehicle classes and the featureless 1.8 m scale marker.
- Use expedition-mini-train-05 for the side elevation, consist order, and sample freight roles; use expedition-mini-train-06 for the passenger-car front and rear proportions. Use cabin-29 plus cabin-31 for the interior, matching the seat or berth state and camera side.
- Use hybrid-rail-layout-00 for track-centerline topology and dimensions; use train-transfer-00 only for the visual concept of the ramped carrier handoff.
- Use train-coupler-00 only for compact end couplers and the retractable service connector.
- Browse the [complete train generation history](trains/README.md) for earlier versions; do not use historical sheets as default references.
