# 06 · Transportation

↖ [Home](../../README.md) ↖ [Framework](../README.md) ↖ [Specification](README.md) ← [05 · Architecture and Sites](05_ARCHITECTURE_AND_SITES.md) → [07 · Technology and Industry](07_TECHNOLOGY_AND_INDUSTRY.md)

**Status:** Canon

**Purpose:** Railway systems, vehicles, movement, railway life, and private domestic rail infrastructure.

**Related:** [Architecture and Sites](05_ARCHITECTURE_AND_SITES.md), [Technology and Industry](07_TECHNOLOGY_AND_INDUSTRY.md), [Daily Closeups](10_DAILY_CLOSEUPS.md), [Train visual references](../references/trains.md)

## Contents

- [Transportation Network](#transportation-network)
- [Vehicles](#vehicles)
- [Transportation and parking](#transportation-and-parking)
- [Mini-train exploration](#mini-train-exploration)
- [The Nomadic Railway World](#the-nomadic-railway-world)
- [Private domestic railway](#private-domestic-railway)

---

## Transportation Network

Movement is one of the defining characteristics of The Compound.

The building has a **circulatory infrastructure** comparable to the internal logistics of a large factory.

### Railway

Railways are deeply integrated into life across the planet, connecting Compounds, cities, factories, wilderness destinations and underground environments. The system uses several interoperable gauges and vehicle scales, from micro-freight routes to very large carriers. It is both planetary infrastructure and a way to explore and inhabit the world. It also supports a nomadic culture: people can travel with mobile homes, visit one another while in transit, gather around shared carriers, and temporarily occupy scenic sidings or remote destinations. The railway is connective tissue for everyday life and social experience, not merely a means of moving freight.

#### Standard dimensions and gauges

![Canonical top-view rail-centerline layout with all 16 lines, their spacings, and the nested 8–4–2–1 vehicle groupings.](../references/trains/hybrid-rail-layout-04.png)

*Layout 04 is the dimensional authority for rail-centerline topology. The horizontal cross-track geometry is to scale; vehicle rows are alternate operating modes.*
[Separate four-scale comparison study](../prompts/10-03-transportation.md#10-03-05)

All railway dimensions use metres. Vehicle dimensions are nominal exterior envelopes; running gear, transfer decks and operating clearances are additional unless specified. For a body-aligned local rail pair, `gauge = body width − 2e`, with canonical edge inset `e = 0.125 m`; the large carrier combines two standard-gauge pairs instead of using a single body-width gauge.

- **Micro-freight pod:** 0.5 m × 0.5 m × 0.5 m. The canonical edge inset is `e = 0.125 m`, so its local rail gauge is `body width − 2e = 0.25 m`.
- **Mini-trains:** city cars are about 2 m long × 1.5 m wide × 2 m high. One-person cars use a 1.25 m gauge and may be open or enclosed, covered or uncovered. City commuters usually use a fixed seat; a passenger car carries at most one person. Freight-configured cars carry secured goods within the same envelope. For long journeys, personal cars may be longer. The Expedition car is 3 m long × 1.5 m wide × 2 m high; its 0.1 m side walls leave about 2.8 m × 1.3 m clear interior. Its seat converts into a 2.3 m × 0.8 m berth, with a 0.5 m side service lane. This comfort layout is not a separate gauge or universal interior rule.
- **Standard modules and carriers:** each module body is 5 m wide × 5 m long × 2.5 m high, with a 10 m double-length version. The carrier floor/support sits about 0.5 m above rail level, making the single-level rail-to-roof envelope 3 m. Each module travels on a matching powered carrier with a 4.75 m standard pair, using the same 0.125 m edge inset.
- **Large carrier:** a 12 m-wide carrier uses two parallel standard-gauge running pairs, each 4.75 m, with their centerlines 6 m apart. The twin pairs support two side-by-side 5 m payload lanes, one aligned over each pair; either lane may travel empty. This is not one 12 m gauge. With both lanes loaded, the 12 m deck leaves a nominal 1 m gap between the two modules and 0.5 m at each outer edge. Carrier wagons may be 5 m or 10 m long to match standard or double-length modules; longer consists are made by coupling powered wagons.

#### Canonical 16-line rail layout

The 16 longitudinal physical rail centerlines are numbered `R1` through `R16` from left to right. Layout 04 gives each line's position and all 15 adjacent centerline distances. With the canonical inset `e = 0.125 m`, the distances are:

`0.25, 0.75, 0.25, 2.25, 0.25, 0.75, 0.25, 1.25, 0.25, 0.75, 0.25, 2.25, 0.25, 0.75, 0.25 m`.

The standard pair groupings are:

- **Eight pod tracks:** `R1/R2`, `R3/R4`, `R5/R6`, `R7/R8`, `R9/R10`, `R11/R12`, `R13/R14`, and `R15/R16`, each 0.25 m gauge.
- **Four mini-train tracks:** `R1/R4`, `R5/R8`, `R9/R12`, and `R13/R16`, each 1.25 m gauge.
- **Two standard-module tracks:** `R1/R8` and `R9/R16`, each 4.75 m gauge.
- **One large-carrier route:** occupies both standard-module pairs together, with the pair centerlines 6 m apart.

A hyphen-separated route-set name lists the physical rail IDs installed in that corridor; it does not mean every listed rail is a separate two-rail track. The paired endpoints are stated explicitly above. Recommended common installations are:

| Installed rail IDs | Typical use | Paired routes and operating limit |
|---|---|---|
| `R1–2–4` | Dense urban areas | Pod `R1/R2` and mini `R1/R4`; they share R1, so they are alternate movements on a shared section. |
| `R1–4` | Mini-train excursions | Mini route `R1/R4`. |
| `R1–8` | Compound interiors and parking | Standard route `R1/R8`. |
| `R1–4–8` | Rail-nomad networks | Mini `R1/R4` and standard `R1/R8` share R1; use one class at a time in the shared section. |
| `R1–2–4–8` | Popular nomad routes | Nested pod, mini and standard pairs `R1/R2`, `R1/R4`, `R1/R8`; these are gauge options on a shared corridor, not three simultaneously clear tracks. |
| `R1–4–8–9–13–16` | Large nomad compositions and moving houses | Two standard pairs `R1/R8` + `R9/R16` for the large carrier, with edge mini pairs `R1/R4` and `R13/R16` at receiving bays. The carrier's swept envelope prevents simultaneous ground-level use of those overlapping mini pairs. |

These are plausible frequency and infrastructure patterns: small nested sets suit dense places, while the full six-line set is specialized and uncommon. Treat a listed set as installed compatibility, not proof of concurrent movement. A shared rail is occupied by one compatible vehicle at a time. Parallel vehicles require non-overlapping swept envelopes and clearances; otherwise use separate track sections or deliberate grade separation. In particular, the large carrier and mini trains cannot run over the same physical section together merely because the line IDs appear in one set.

The 0.5 m cube above is the standard **rail pod**. Daily Closeups also uses larger, floor-running or service-hatch micro-freight robots about 1 m × 1 m or 1 m × 2 m. Those are distinct classes and do not use the 0.25 m pod pair unless a dedicated compatible guideway is established.

Each module or carrier wagon has two independently articulating wheel trains (bogies), one near each end. Every wagon is independently self-propelled and has traction motors and onboard autonomous driving and safety controls; a locomotive is not required. Chassis, bogies, couplers and track interfaces are standardized within each vehicle class and load rating. Every coupling has a compact load-bearing mechanical lock and a separate automatically aligned service connector. The retractable connector carries data and energy, plus separate potable/white-water, gray-water and black-water lines for standard wagons and large carriers. It retracts into a protected, nearly flush housing when uncoupled. Wagon shells and finishes remain customizable to use and context.

#### Visual continuity for railway depictions

Use the [canonical hybrid-rail-layout-04 diagram](../references/trains/hybrid-rail-layout-04.png) for line positions, gauges and nested route topology. [train-transfer-04](../references/trains/train-transfer-04.png) is retained as an early engineering study from the planetary railway’s inception; it provides historical visual context, not an operational track drawing. This section and layout 04 govern current dimensions and topology. The earlier [hybrid-rail-layout-00 A–H chart](../references/trains/hybrid-rail-layout-00.png) is historical and its dimensions are superseded. The [train-family-07 chart](../references/trains/train-family-07.png) visualizes the current measured vehicle envelopes; its SVG source is [train-family-07.svg](../references/trains/train-family-07.svg). This section remains the dimensional authority. Use the [me-shadow-01 silhouette](../references/people/me-shadow-01.png), derived from me-body-08, as the 1.8 m scale marker when a human silhouette is needed.

Keep end views truly end-on, with wheelsets edge-on; show wheel faces in side elevation. Keep standard bogies, chassis and couplers appropriate to each load class. A bathing or makeup wagon may use restrained vintage, steampunk or Victorian details; a shopping carrier can stay minimal to focus attention on its goods. Personal owners may customize their own interiors and exteriors; these are contextual choices, not fleet-wide style rules.

#### Rail surface by context

![A person pushes a stroller at a wet pedestrian crossing where paired rails sit flush with the pavement behind a departing wagon.](../../generated/10-specs/10-03-02-02-public-embedded-tramway.png)

*Flush rails and a separate drain let people cross the wagon route on a continuous walking surface.*

The railway has two deliberately different visual modes:

- **Embedded tram-like rail:** In dense people-populated areas—downtown concourses, plazas, markets, cafés, shopping districts and malls—the light passenger or wagon rails are normally recessed into a level, walkable pavement. Use flush or near-flush rail heads, a continuous paved track bed, drainage and clear pedestrian priority so people can step across without catching a foot. Keep the paired rails and gauge legible without making the route a trip hazard.
- **Conventional supported rail:** In private bedroom blocks, tunnels, remote landscapes, suspended routes, factory yards, dam works, shipyards, outback travel and other external or operational areas, use ordinary visibly supported track: paired rails, sleepers or a clear structural bed, ballast or a deck, guardrails where needed and physically connected platforms.

This is a surface-treatment choice, not a change of gauge or vehicle class. A public tram-like route still needs continuous paired rails, consistent gauge, drainage and mechanically explicit turnouts. A private domestic platform uses conventional supported rails, never a downtown-style flush tram strip.

Large carriers are 12 m wide and use two 4.75 m running pairs 6 m apart. Their powered carrier wagons match 5 m standard or 10 m double-length modules. A double-height carrier stacks two 2.5 m-high module bodies over the same 0.5 m bogie/deck base, for a 5.5 m rail-to-roof envelope. Keep both levels structurally supported and the shared base visible.

#### Shared pod and mini-train movement

The nested light routes use the canonical pairings above. A pod and a mini train can use compatible nested gauges on the same corridor, but a mini-train's swept envelope reserves the route while it is passing. Adjacent 0.5 m pod bodies may overlap laterally on closely grouped pod pairs; stagger their positions longitudinally or use a separated level wherever the swept envelopes overlap.

An in-motion pod delivery uses a designated docking section outside the mini-train swept envelope or on a protected separate level. The pod matches speed, locks to the delivery port, transfers its cargo, and returns to its route. It does not use an occupied shared pair.

#### Module trams, large carriers and side transfers

An autonomous module carrier uses either standard pair `R1/R8` or mirrored pair `R9/R16` at 4.75 m gauge. Its platform is sized to the 5 m standard module or 10 m double-length module. The large carrier is built from the two standard-gauge running pairs together; the bogie/running sets stay parallel and 6 m apart across the 12 m body. The carrier does not use one continuous 12 m gauge or a centered third rail.

In transfer halls, ordinary rail approach lines remain in the floor plane on a level, continuous track bed. Mini-train receiving bays are at the **sides** of the large carrier. A designated side ramp deploys from a carrier edge and presents a 1.25 m-gauge rail pair aligned to the mini-train. The mini approaches on a parallel floor-level route; a broad, supported turnout and ramp guide it toward the side receiving bay. Only the ramp rises to the carrier deck. There is no elevated center mini-train route and no front/rear-only loading bridge. Both carrier sides may have receiving bays; a transfer uses one bay at a time.

The bridge locks mechanically, deploys edge guides and confirms rail alignment before entry. Carrier and mini-train match direction and speed, then the interlock authorizes the low-speed crossing. The ramp is load-bearing transfer infrastructure, not a structural side coupler. A ground-level side approach remains outside the carrier's moving swept envelope until the turnout enters the locked ramp. Do not show the mini-train running beside or beneath the carrier on a route that overlaps its footprint.

Each module is secured to a powered transfer sled. At a destination, a powered transfer deck moves the sled sideways from a stopped and locked carrier to a parking spur or engineered level pad. The sled locks in place and can connect to standardized utility interfaces. A carrier consist can leave while the module remains parked.

#### Rotary bogie transfer pockets

At selected junctions, a wagon can make a controlled 90-degree route change without placing the entire wagon on one rotating turntable. The wagon stops and locks. A dedicated rotary rail cassette receives one wheel train at a time and turns it through the required angle while the other wheel train remains supported and secured. Powered translating transfer carriages then reposition the two bogies in sequence along the quarter-turn route and align them with the outgoing guideway. The wagon stays supported and level as it changes heading. Fixed-pivot bogie turntables alone cannot reposition both bogies onto a perpendicular route; the translating frames and their coordinated movement are essential parts of this specialized transfer pocket. This is not a sharp 90-degree curve in ordinary track.

The design has a real-world component-level precedent: rail maintenance specifications include 90-degree bogie turntables, and rolling-stock standards use turntables or traversers to test bogie rotation relative to a vehicle body. The Compound's sequential, load-bearing route-change system extends those workshop mechanisms into a specialized operating junction. [Metro Manila Subway Project bogie-turntable requirements](https://www.ps-philgeps.gov.ph/home/images/BAC/ForeignAssitedProjects/2019/PH-P267/CP106/08%20Maintenance%20Vehicle%20and%20Depot%20Equipment_12%20Dec%202019%20%28PA%29.pdf); [Transport for NSW bogie-swing standard](https://standards.transport.nsw.gov.au/_entity/annotation/e48193ab-a435-ed11-9db2-000d3ae019e0).

#### Transfer speeds and autonomous operation

Transfer speeds are deliberately low and apply only in designated, interlocked sections:

- Terminal and yard movements: at most 1.5 m/s.
- Mini-train transfer across the locked carrier ramp: at most 0.5 m/s, with relative speed at the receiving interface no greater than 0.05 m/s.
- Micro-freight docking to a moving mini-train, module tram or carrier: at most 1 m/s through the docking section, with relative speed no greater than 0.05 m/s.
- Module sled lateral transfer: at most 0.1 m/s, with the wagon stationary and locked.
- Rotary bogie-pocket approach and departure: at most 0.5 m/s; the wagon is stationary during indexing. Rotary cassettes turn at no more than 0.25 revolutions per minute, and translating decks move at no more than 0.1 m/s.

People schedule journeys, deliveries, destinations and timing through one shared software system. Route planning, traffic separation, switch operation, docking alignment and safety interlocks are autonomous. Each wagon also has local controls and traction motors, allowing it to move independently or coordinate with a coupled consist. The fleet's exact energy source remains intentionally undocumented.

The railway transports:

- materials
- components
- tools
- machinery
- fabricated parts
- finished projects
- storage containers
- expedition equipment
- complete modules

Personal and utilitarian use are separate from vehicle scale: a carrier of any suitable class may serve a person or the shared logistics network. Large carriers can take a person's assembled home into the mountains or deep cave regions. On long-distance journeys, a carrier may send mini-trains or micro-freight scout units ahead—sometimes hundreds of metres or kilometres—to inspect the route and report conditions.

Rail branches and scenic sidings provide places to stop, park and settle. Some destinations have dedicated landing or parking forks near waterfalls, beaches, mountain overlooks, jungle clearings and cave entrances. People may stay for weeks or months, then move on; temporary occupation does not make a place permanent private property. Unused claimed space eventually returns to public availability. Many such sites are near a railway.

Mini-trains can also make social visits to large carriers, including during a journey. Coupling and transfer arrangements allow guests to join an on-the-rails gathering or moving party. Such connections should remain physically legible and use appropriate low-speed or designated transfer sections.

The rail network includes elevated routes and connections between buildings where appropriate, allowing recreational journeys to places such as jungle waterfalls or rooftop-connected city districts. These routes should respect terrain, safety and the distinct scales of the rail system.

#### The owner's dispersed personal railway home

There is no room in the owner's Compound for one enormous personal carrier. Instead, personal large wagons are distributed across the mountain, the surface and caves, forming a dispersed home landscape connected by rail. An underground terminal acts as a personal hub, with railway branches serving the different areas. The owner especially enjoys exploring its subterranean routes by mini-train, including routes that reveal the inner workings of the autonomous industry.

The owner's home-base wagons include a wardrobe-shop, a home office with its own data servers, a bedroom and intimate spaces. While travelling, these spaces can be made opaque or transparent according to place and circumstance. Privacy systems allow the owner to sleep even beside a busy downtown street with windows and walls discreetly closed.

Standard utility interfaces let parked wagons share hydraulics, power, network and sewer services. The railway's traction power remains unspecified. Some large carriers also have to bring their own water tanks or waste, sewage and garbage collection capacity. The system should show believable standardized connections without implying that every stop provides every service.

The railway is not a single scenic train track.

It is a **distributed network**.

Tracks should:

- cross multiple workshop levels
- pass through modules
- cross open structural spaces
- connect transfer platforms
- disappear into tunnels
- enter caves
- connect to vertical lifts
- run alongside conveyors
- continue into the mountain

The railway should feel like the building’s **arterial logistics system**.

### Other movement systems

The Compound also contains:

- horizontal conveyor belts
- small goods lifts
- freight elevators
- people elevators
- module transfer elevators
- overhead cranes
- gantries
- lifting platforms
- service bridges
- mechanical transfer tables
- stairs
- catwalks

The infrastructure should have believable destinations and clearances.

### Pedestrian access to modules

The modular transfer system is not the only way to reach a module.

Once a module is installed in its bay, it remains directly accessible to people. The permanent megastructure provides stairs, galleries, catwalks, bridges, lifts and access platforms around the modular bays.

A person should be able to visit an installed module without first moving it to another location. For example, the owner may simply walk from the main transfer hall to an electronics, CAD, sewing or storage module to retrieve something that was left there.

This creates two independent but connected systems:

> **pedestrian circulation** for visiting and using modules

> **module logistics** for physically relocating modules

The distinction should be visible in the architecture. Human circulation routes remain attached to the permanent building skeleton, while modules travel through dedicated transfer infrastructure.

---

## Vehicles

Vehicles are allowed, but they should fit the personality of The Compound.

Preferred qualities:

- modern
- geometric
- blocky
- elegant
- functional
- slightly eccentric
- compact or medium scale

Reference directions include:

- Cybertruck-like geometric simplicity
- modern utility design
- compact 4×4 forms
- Brazilian industrial utility aesthetics
- Engesa-inspired blocky geometry

Avoid:

- muscle cars
- oversized pickup trucks
- aggressive off-road trucks
- monster vehicles
- military attack aesthetics
- excessive visual power

Vehicles should feel like practical personal tools, not symbols of dominance.

**No helicopters.**

---

## Transportation and parking

The Underground Canopy extends the planetary railway into the vertical volume of the cave.

Mini-trains can cross suspended bridges, follow wall-mounted guideways, stop at observation platforms and enter natural or engineered tunnels. Module trains may serve suitable transfer platforms. Large carriers require purpose-designed clearances and should not be forced onto narrow suspended routes.

Parking and staging areas are important destinations in their own right:

- several mini-trains parked side by side
- a module carrier waiting at a transfer platform
- a mobile module parked on a dedicated structural deck
- a quiet railway siding overlooking a cavern
- a maintenance vehicle beside a cable junction
- an isolated observation platform with a small furnished module

These spaces allow people to stop, explore and temporarily occupy the cave rather than merely pass through it. Temporary occupation does not imply permanent private ownership of the surrounding cave.

---

## Mini-train exploration

![A passenger stands at the doorway of a compact one-person rail car beside a supported rural track in a green river valley.](../../generated/10-specs/10-03-01-02-mini-train-open-landscape.png)

*At the rural platform, the doorway and passenger give the one-person car a recognizable scale.*

Mini-trains are a natural way to experience the industrial world. They can travel through factory corridors, pass machinery, stop at inspection platforms and explore spaces that are not intended as ordinary pedestrian routes.

Provide believable rail clearances, sidings, platforms, switches, crossings and safe places to stop. Some routes may pass close enough to machinery for a visitor to inspect mechanisms, while other areas remain separated for operational reasons.

Reference charts: [standard train family](../references/trains/train-family-07.png) (measured vehicle proportions), [canonical hybrid rail-centerline layout](../references/trains/hybrid-rail-layout-04.png), [inception-era transfer engineering study](../references/trains/train-transfer-04.png), [train visual-reference page](../references/trains.md), [coupler detail](../references/trains/train-coupler-00.png), the paired [Expedition side elevation and payload roles](../references/trains/expedition-mini-train-05.png) / [front and rear end elevations](../references/trains/expedition-mini-train-06.png), and the paired [Expedition cabin seat view](../references/trains/mini-train-cabin-29.png) / [berth view](../references/trains/mini-train-cabin-31.png). The standard city mini-train car is about 2 m × 1.5 m × 2 m and usually has one fixed seat. The Expedition car is about 3 m × 1.5 m × 2 m, leaving a 2.8 m × 1.3 m interior for the seat-bed and side service lane.

The experience should reveal the scale and variety of the industry without turning the facilities into a theme park. Mini-train cabins have no steering wheel. A large central tablet handles route selection, railway-line diagrams and most controls; one or two traction/brake levers and a small number of tactile mechanical buttons remain. Practical cabins also provide power outlets, task lighting and secured storage. In the Expedition cabin, each long wall has a side-entry door and a full-size operable window; the doors are never placed on an end wall. Cabinet layouts and stored items differ between the two sides. City cabins usually have one fixed seat. The Expedition long-distance cabin is about 3 m × 1.5 m × 2 m; walls leave about 2.8 m × 1.3 m clear inside. Its single seat converts into a 2.3 m × 0.8 m berth, with a 0.5 m side service lane. A fold-away toilet is available only while the berth is stowed and stays visually hidden in ordinary scenes. The default is technical and practical, with a little warmth for comfort; owners may customize their own cars with different amenities or a more aesthetic style. The arrangement may take cues from the integrated, tactile controls of modern performance-car interiors, without copying a specific product.

---

## The Nomadic Railway World

The planetary railway is also a way of life. It allows people to move their homes, workspaces, social spaces and equipment through a connected world of cities, wilderness, industrial environments and remote destinations.

This is not simply a railway with passenger trains. It is a mobile culture supported by interoperable railway scales and standardized infrastructure.

### Mobile living

![A mobile home is secured to a carrier wagon on one straight supported railway beside a mountain valley.](../../generated/10-specs/10-03-03-01-mobile-homes-scenic-siding.png)

*Rail nomadism joins travel, temporary dwelling and visits without making every railway vehicle a generic passenger train.*

People may travel in standardized modules and large carriers configured as:

- bedrooms
- home offices
- workshops
- shops
- markets
- shared living spaces
- complete mobile homes

A carrier may transport one person's assembled home or several modules together. Different carrier scales serve different needs, and the vehicle must fit the route and available clearances.

The mobile home is not necessarily a permanent residence at one location. It can travel between cities, wilderness destinations, industrial regions and cave networks.

### Social railway life

The railway supports social experiences as well as individual travel.

People may visit friends aboard a moving carrier, gather in shared modules, travel together for part of a journey, or form temporary social groups around a destination.

Mini-trains can connect with larger carriers using appropriate coupling or transfer arrangements, including designated low-speed sections. Such interactions should be physically legible and operationally plausible.

In [The Expedition](../stories/02-the-expedition.md), a mini-train collects the traveler at a remote stop and carries her equipment in separate freight cars on the way to a gathering. This is a particular pickup arrangement, without implying that every remote stop has the same service.

The canonical [Expedition](../stories/02-the-expedition.md) uses one recurring dark-charcoal mini-train with a comfortable enclosed long-distance passenger car and two coupled freight cars. The passenger car is independently powered and has a technical, customizable cabin with a tablet-led control console and a folding seat-bed. It is about 3 m long × 1.5 m wide × 2 m high, with a clear interior about 2.8 m × 1.3 m: longer and wider than the standard city car to provide a nap-length berth and a usable side lane. Each freight car is also self-propelled. In consist order, the first freight car is a gear wagon with a variable, secured load; the second is the mule wagon. The mule wagon carries the expedition's two matching mules folded and secured during transit, one while its partner is deployed, or is empty when both are in use. These are changing load states, not extra or replacement robots. The consist carries supplies along connected railway while the traveler follows a surveyed foot route and meets it at designated stops. This is one configured expedition consist, not a universal mini-train layout. Its outdoor rail line runs just beyond a small carved cave-exit corridor; the walking route reaches it through the connected cave passage.

The railway should feel lived in, but avoid turning every scene into a crowded festival. Quiet journeys, solitary exploration and small gatherings are equally valid.

### Destinations and temporary occupation

The network connects permanent settlements and industrial infrastructure with temporary destinations:

- mountain overlooks
- waterfalls
- beaches
- jungle clearings
- cave entrances
- remote lakes
- scenic sidings
- isolated observation platforms

Dedicated parking forks and sidings allow carriers to stop without obstructing through traffic. People may stay for weeks or months, then move on. Temporary occupation does not create permanent private property; unused space returns to public availability.

A parked carrier should have believable access to power, water, network, waste handling or other services where those are available. Some carriers provide their own capacity.

### The railway as landscape

Railway infrastructure should be visible as a distributed network rather than one continuous track.

It may cross valleys, enter mountains, pass through industrial facilities, follow elevated routes, connect cities, and reach remote wilderness destinations. Different vehicle scales and track systems should be integrated without losing their distinct purposes.

Scenic routes, transfer stations, maintenance facilities and ordinary utility lines all belong to the same world, but they should not look identical.

### Visual character

A nomadic railway scene should communicate both movement and the possibility of stopping.

Show a coherent landscape with rail routes, mobile carriers, sidings, stations or remote platforms. A few occupied or parked carriers can establish the human scale and social possibility of the system.

The essential idea is freedom of movement: people can carry meaningful parts of their lives with them and choose where to stay, without needing to own the landscape permanently.

---

## Private domestic railway

![A burgundy bath wagon, green wardrobe wagon and lit vanity wagon stand beside a private bedroom platform on supported track.](../../generated/10-specs/10-03-04-02-private-domestic-railway.png)

*The bath, wardrobe and vanity wagons dock beside the bedroom. The boarding sill marks the transition from the house to the train.*

The bedroom is part of a single large private hall, or a linked set of intimate halls, carved deep inside the mountain. Immediately outside it is a private railway platform resembling a small, cozy subway station: a conventional supported track enters from sealed tunnels, the bedroom platform has a sliding deck, and the entire block is permission-controlled. Other people, public trains and ordinary walkers cannot enter without my permission; an unauthorized person on foot would trigger an alert. Show this through protected geometry, gates, boundary hardware or an empty guarded approach rather than intrusive interface text.

The bathing, wardrobe and makeup wagons form a permanent personal trainset assigned to the home. The wagons are normally stabled on private tracks in the underground caves around the bedroom, not circulating through the open public system. When requested, the relevant trainset travels through the locked private block and docks at the bedroom platform; it usually remains there or on the owner's adjacent private route rather than entering public traffic. The bathing wagon is intimate and private: it extends the bedroom, with a warm pool, sauna, shower and towels inside a closed, cozy, opaque or discreetly screened module. It must not open onto a public concourse, an exposed fjord, a jungle vista or an outdoor-facing platform while in use. The wardrobe wagon holds clothing, accessories, climbing gear and workshop garments; the makeup wagon includes a vanity, cosmetics and hand-care equipment. Couplers, service panels, drainage, safety hardware, sliding decks, clearances and repeated wear should make these modules read as usable railway equipment rather than decorative capsules. Windows in intimate wagons may be absent, frosted, curtained or oriented only toward the private hall and platform.

A typical morning sequence is:

1. A breakfast service robot delivers a proper breakfast after the resident orders it on a mobile device.
2. The resident eats while looking across the fjord or cave and queues the day's train connections.
3. The bathing wagon arrives with a warm pool, sauna, shower and towels.
4. The trainset advances or the next module slides into place: wardrobe, then makeup.
5. The resident chooses clothing and applies the signature eyeliner while ordinary batch trains and freight movements continue far beyond the private block.

The detailed dimensions, rail topology and docking rules remain governed by [Railway](06_TRANSPORTATION.md#railway). A Daily Closeups prompt should repeat only the scene-critical geometry needed to keep a visible track legible.
