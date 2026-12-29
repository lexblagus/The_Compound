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

![Approximate vehicle-scale comparison of four railway classes; exact track layout is shown in the A–H diagram below.](../../generated/10-specs/10-03-05-railway-scale-comparison.png)


*Vehicle scale comparison only; use the dimension table and A–H centerline diagram below for gauges and route layout.*
[Prompt](../prompts/10-03-transportation.md#10-03-05)

All railway dimensions use metres. Vehicle dimensions are nominal exterior envelopes; running gear, transfer decks and required clearances are additional unless specified.

- **Micro-freight:** the standard pod is 0.5 m × 0.5 m × 0.5 m, including refrigerated delivery pods. It uses a two-rail light track with a nominal 0.35 m gauge.
- **Mini-trains:** the standard open or enclosed single-person car is approximately 2 m long × 1 m wide × 2 m high, with four wheels, and uses a 0.70 m gauge. Passenger cars carry at most one person; freight-configured cars carry secured small goods within the standard envelope. Covered and uncovered passenger carriers are both common. City commuters usually use a fixed seat in this standard envelope. For long journeys, a personal car may be longer or wider than the city envelope. The Expedition car is approximately 3 m long × 1.5 m wide × 2 m high; walls about 0.1 m thick leave a clear interior about 2.8 m × 1.3 m. Its single seat converts into a 2.3 m × 0.8 m berth, with a 0.5 m side service lane. This is a personal comfort variant, not a separate gauge or a universal rule: some people may choose it for a short city trip, and some standard cars may be customized. Cars may be coupled into short trains.
- **Standard module:** room modules are 5 m wide × 2.5 m high, with either a 10 m standard length or a 20 m double length. Each travels on its own support sled or a matching module wagon. In the hybrid layout below, the standard module rail gauge is 4.75 m; the module body overhangs the rail centerlines by about 0.125 m per side.
- **Large carrier:** the standard large-carrier wagon is 20 m long × 10 m wide × 2.5 m high and uses the full 10 m A–H rail gauge. Module-carrying wagons are available in 10 m and 20 m lengths to match the corresponding module length. Each platform level carries one module; two stacked 2.5 m module levels make a 5 m double-height configuration. Multiple wagons couple into a long consist.

#### Hybrid rail-centerline layout

![Top-view rail-centerline map for the eight-track-line hybrid system, with micro-freight, mini-train, standard-module and large-carrier pairs.](../references/trains/hybrid-rail-layout-00.png)

*The diagram uses rail centerlines. Vehicle footprints are placed at separate longitudinal stations to make each pairing readable.*

The eight longitudinal rail centerlines A–H span 10.00 m from A to H. Their positions from A are A=0.00 m, B=0.35 m, C=0.70 m, D=4.75 m, E=5.25 m, F=9.30 m, G=9.65 m and H=10.00 m. The layout is symmetric around the corridor midpoint.

- Micro-freight pairs are A–B and B–C, each 0.35 m gauge; they share rail B. Their 0.5 m-wide pod bodies overlap laterally if placed side by side, so adjacent pods must be longitudinally staggered or grade-separated.
- The mini-train pair is A–C, 0.70 m gauge. Its mirrored counterpart is F–H, also 0.70 m. A mini-train reserves its full swept envelope; it cannot share the adjacent micro pair at the same elevation while passing.
- Standard module pairs are A–D and E–H, each 4.75 m gauge. Their 5.0 m-wide module bodies leave a nominal 0.25 m gap between neighboring bodies when both standard tracks run in parallel. Civil and swept-envelope clearances still govern curves, platforms and structures.
- The large carrier pair is A–H, 10.00 m gauge. Because this vehicle spans the full outer envelope, it cannot share the same-level section with independently moving standard modules or light vehicles shown inside that span.

The diagram compares rail-pair choices; it is not a promise that every pair can be occupied at once. Two standard module tracks may operate side by side when their structures and swept clearances are designed for it. A large carrier, standard module tracks and light-rail pairs require separate longitudinal sections or grade-separated structures wherever their envelopes overlap. Keep these constraints explicit in any scene showing multiple routes.

The 0.5 m micro-freight dimension above is the standard **rail pod** envelope. Daily Closeups also uses larger, floor-running or service-hatch micro-freight robots approximately 1 m × 1 m or 1 m × 2 m. These are distinct vehicle classes, not an expansion of the 0.35 m-gauge pod. A larger service robot must not be shown occupying the standard micro-freight rail pair unless a prompt explicitly establishes a dedicated compatible guideway.

Each module or carrier wagon has two independently articulating wheel trains (bogies), one near each end. Each wheel train has four wheels on each side, eight wheels total. Platform wagons use articulated interconnectors; their joints can articulate up to 90 degrees at a dedicated rotary transfer pocket. This is the maximum mechanical articulation, not a normal track curve. Ordinary running curves remain continuous and broad enough for the complete vehicle envelope.

Within each vehicle class and load rating, chassis, underframes, bogies or wheelsets, couplers and track interfaces are standardized mass-produced components. The four vehicle classes have their own appropriate dimensions and load ratings; a small-scale bogie is not visually or mechanically interchangeable with a carrier bogie. Every wagon is independently self-propelled, with its own traction motors and onboard autonomous driving and safety controls; a locomotive is not required to pull unpowered wagons. Each coupling has a narrow, load-bearing mechanical lock and a separate, automatically aligned service connector. The mechanical coupler carries all structural load. The retractable service connector carries data and energy, plus separate potable/white-water, gray-water and black-water lines on standard wagons and large carriers; it retracts into a protected, nearly flush housing when uncoupled. It is a compact interface, not a bundle of prominent external hoses. Micro-freight and mini-train couplings use the mechanical lock and only the service links needed by their class. The exact onboard energy source is intentionally undocumented. This common industrial base keeps maintenance and coupling predictable while leaving room for different wagon bodies and finishes.

#### Visual continuity for railway depictions

Keep vehicle dimensions and rail topology consistent across images. The canonical [train-family-06 chart](../references/trains/train-family-06.png) follows the clean catalog style preferred in train-family-01 and train-family-02 and uses the [me-shadow-01 silhouette](../references/people/me-shadow-01.png), derived from me-body-08, as its 1.8 m scale figure. The chart is canonical for vehicle appearance, views and orientation; use the [hybrid rail-centerline diagram](../references/trains/hybrid-rail-layout-00.png) and the dimensions above for track topology. The train-family chart's rendered pixel ratios remain illustrative, not an exact shared-scale engineering drawing. The 20 m × 10 m × 2.5 m large carrier is twice the length and width of the 10 m × 5 m × 2.5 m standard wagon, with equal height. Micro-freight uses a 0.35 m gauge; mini-trains use 0.70 m. The large carrier uses the full 10.00 m A–H gauge, while standard module pairs use 4.75 m gauge. All couplers are at vehicle ends. A separate retractable, interlocked ramp bridge is the defined mini-train transfer method for entering a carrier; it is a transfer interface, not a side-mounted structural coupler. Front and rear views are straight end-on views; side views are true side elevations. In end views, wheelsets are edge-on and wheel faces are visible only in side views. The Expedition variant is about 3 m long × 1.5 m wide × 2 m high, with a 2.8 m × 1.3 m clear interior, two side-entry doors and a 2.3 m × 0.8 m folding seat-bed. Freight loads fit securely within their applicable envelope. Each passenger car carries at most one person. Standard rail, gauge, bogies, chassis and couplers do not force every wagon to share one body style: theme and use determine the body. A bathing or makeup wagon may use restrained vintage, steampunk or Victorian details; a shopping carrier can be minimal so the goods remain the focus. Personal owners may customize their train interiors and exteriors; these are contextual choices, not fleet-wide style rules.

Show track pairs as distinct and physically supported. Keep routes straight or parallel where possible. A same-level crossing or merge needs a visible, mechanically plausible switch; a grade-separated crossing needs clear vertical separation and structural support. Do not draw rails that simply overlap, branch without turnouts, or visually merge different gauges. Use the A–H centerline map to distinguish shared rail lines from separate pairs, and do not place vehicles on overlapping pair choices in the same level section. Mini-train carrier transfers use the defined receiving deck and retractable ramp bridge: align the ramp's 0.70 m rails with the mini-train pair and receiving bay, mechanically lock the bridge, speed-match both vehicles, and interlock the entry. Keep multi-route scenes sparse enough that each interaction can be followed.

#### Rail surface by context

![A compact tram-like wagon route crosses a public cave district on rails set into level paving.](../../generated/10-specs/10-03-02-public-embedded-tramway.png)

*In people-populated places, embedded rails preserve easy pedestrian crossings while remaining continuous and mechanically legible.*

The railway has two deliberately different visual modes:

- **Embedded tram-like rail:** In dense people-populated areas—downtown concourses, plazas, markets, cafés, shopping districts and malls—the light passenger or wagon rails are normally recessed into a level, walkable pavement. Use flush or near-flush rail heads, a continuous paved track bed, drainage and clear pedestrian priority so people can step across without catching a foot. Keep the paired rails and gauge legible without making the route a trip hazard.
- **Conventional supported rail:** In private bedroom blocks, tunnels, remote landscapes, suspended routes, factory yards, dam works, shipyards, outback travel and other external or operational areas, use ordinary visibly supported track: paired rails, sleepers or a clear structural bed, ballast or a deck, guardrails where needed and physically connected platforms.

This is a surface-treatment choice, not a change of gauge or vehicle class. A public tram-like route still needs continuous paired rails, consistent gauge, drainage and mechanically explicit turnouts. A private domestic platform uses conventional supported rails, never a downtown-style flush tram strip.

For large carriers, retain the 10 m width, 10 m or 20 m wagon length matched to its module, and 2.5 m single module height. A 5 m double-height configuration uses two distinct, structurally supported module levels, one module on each level.

#### Shared micro-freight and mini-train corridor

The shared light-rail arrangement uses three rails for two micro-freight pairs: A–B and B–C, each 0.35 m gauge. The mini-train uses the outer rails A–C as one 0.70 m pair. The mirrored group F–G–H uses the same dimensions. The pod bodies are 0.5 m wide while adjacent pair centerlines are only 0.35 m apart, so two pods on the neighboring pairs must be longitudinally staggered or grade-separated; they cannot pass side by side at the same longitudinal position. A mini-train's swept envelope reserves both micro subtracks while it occupies A–C or F–H.

An in-motion delivery to a mini-train uses a designated docking section with a separate micro-freight pair beyond the mini-train's swept envelope or on a protected lower level. The pod matches the mini-train's speed, locks to a delivery port, transfers its cargo, and returns to its route. The shared A–B–C rail group alone is not used for this handoff while occupied by a mini-train.

#### Module trams, large carriers and transfers

![A mini-train crosses a supported retractable ramp bridge into a large carrier receiving deck.](../references/trains/train-transfer-00.png)

*Illustrative ramp-transfer concept. Follow the written gauge, clearance, speed and interlock rules; the generated image is not a dimensional drawing.*

An autonomous module tram carries one standard module at a time on a 4.75 m support gauge (A–D or mirrored E–H). It supports either the 10 m standard module or the 20 m double-length module on a correspondingly sized sled or wagon. A separate 0.35 m-gauge micro-freight pair runs through a protected underframe channel with 0.8 m clear height. The 0.5 m pod can pass beneath the module and deliver through a secure lower module port. The channel is too small for a mini-train; people reach a module from a stopped mini-train at a passenger access platform.

The large carrier uses the 10.00 m A–H support gauge. Light-rail and standard-module pairs shown inside the A–H envelope are separate alternatives or grade-separated routes, not same-level lanes that can operate beneath an occupied carrier. The two standard module pairs A–D and E–H can run side by side when their structural supports and swept clearances are designed for it.

A mini-train can transfer to a receiving bay on a carrier deck using a retractable side transfer bridge. The bridge extends to the parallel 0.70 m mini-train route, aligns its rails to the receiving bay, locks mechanically and deploys edge guides. Where their track elevations differ, the bridge has a shallow supported incline; it does not create an abrupt step. The mini-train and carrier synchronize direction and speed before entry; transfer is interlocked and limited to designated low-speed sections. The ramp is load-bearing transfer infrastructure, not a structural side coupler. Keep the protected micro-freight channel and its delivery ports distinct from the passenger ramp.

Each module is secured to a standard transfer sled. At a destination, a powered transfer deck moves the sled sideways from the carrier onto a parking spur or engineered level pad. The wagon must be stopped and locked before the transfer begins. The sled then locks to the parking position and can connect to standardized utility interfaces for hydraulics, power, network and sewer. A carrier consist can leave while the module remains parked.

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

![A single-person mini-train follows a supported railway through a green mountain valley toward a connected station.](../../generated/10-specs/10-03-01-mini-train-open-landscape.png)

*The railway is both practical transport and a way to explore the planet.*

Mini-trains are a natural way to experience the industrial world. They can travel through factory corridors, pass machinery, stop at inspection platforms and explore spaces that are not intended as ordinary pedestrian routes.

Provide believable rail clearances, sidings, platforms, switches, crossings and safe places to stop. Some routes may pass close enough to machinery for a visitor to inspect mechanisms, while other areas remain separated for operational reasons.

Reference charts: [standard train family](../references/trains/train-family-06.png), [hybrid rail-centerline layout](../references/trains/hybrid-rail-layout-00.png), [ramped carrier transfer](../references/trains/train-transfer-00.png), [train visual-reference page](../references/trains.md), [coupler detail](../references/trains/train-coupler-00.png), the paired [Expedition side elevation and payload roles](../references/trains/expedition-mini-train-05.png) / [front and rear end elevations](../references/trains/expedition-mini-train-06.png), and the paired [Expedition cabin seat view](../references/trains/mini-train-cabin-29.png) / [berth view](../references/trains/mini-train-cabin-31.png). The standard city carrier remains 2 m × 1 m × 2 m and usually has one fixed seat. The Expedition car is about 3 m × 1.5 m × 2 m, leaving a 2.8 m × 1.3 m interior for the seat-bed and side service lane.

The experience should reveal the scale and variety of the industry without turning the facilities into a theme park. Mini-train cabins have no steering wheel. A large central tablet handles route selection, railway-line diagrams and most controls; one or two traction/brake levers and a small number of tactile mechanical buttons remain. Practical cabins also provide power outlets, task lighting and secured storage. In the Expedition cabin, each long wall has a side-entry door and a full-size operable window; the doors are never placed on an end wall. Cabinet layouts and stored items differ between the two sides. City cabins usually have one fixed seat. The Expedition long-distance cabin is about 3 m × 1.5 m × 2 m; walls leave about 2.8 m × 1.3 m clear inside. Its single seat converts into a 2.3 m × 0.8 m berth, with a 0.5 m side service lane. A fold-away toilet is available only while the berth is stowed and stays visually hidden in ordinary scenes. The default is technical and practical, with a little warmth for comfort; owners may customize their own cars with different amenities or a more aesthetic style. The arrangement may take cues from the integrated, tactile controls of modern performance-car interiors, without copying a specific product.

---

## The Nomadic Railway World

The planetary railway is also a way of life. It allows people to move their homes, workspaces, social spaces and equipment through a connected world of cities, wilderness, industrial environments and remote destinations.

This is not simply a railway with passenger trains. It is a mobile culture supported by interoperable railway scales and standardized infrastructure.

### Mobile living

![A mobile home is secured to a carrier wagon on one straight supported railway beside a mountain valley.](../../generated/10-specs/10-03-03-mobile-homes-scenic-siding.png)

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

![A cozy bedroom hall opens onto a protected underground platform where a personal service wagon docks on supported track.](../../generated/10-specs/10-03-04-private-domestic-railway.png)

*Private domestic trains arrive through a permission-controlled tunnel block and extend the resident’s intimate home.*

The bedroom is part of a single large private hall, or a linked set of intimate halls, carved deep inside the mountain. Immediately outside it is a private railway platform resembling a small, cozy subway station: a conventional supported track enters from sealed tunnels, the bedroom platform has a sliding deck, and the entire block is permission-controlled. Other people, public trains and ordinary walkers cannot enter without my permission; an unauthorized person on foot would trigger an alert. Show this through protected geometry, gates, boundary hardware or an empty guarded approach rather than intrusive interface text.

The bathing, wardrobe and makeup wagons form a permanent personal trainset assigned to the home. The wagons are normally stabled on private tracks in the underground caves around the bedroom, not circulating through the open public system. When requested, the relevant trainset travels through the locked private block and docks at the bedroom platform; it usually remains there or on the owner's adjacent private route rather than entering public traffic. The bathing wagon is intimate and private: it extends the bedroom, with a warm pool, sauna, shower and towels inside a closed, cozy, opaque or discreetly screened module. It must not open onto a public concourse, an exposed fjord, a jungle vista or an outdoor-facing platform while in use. The wardrobe wagon holds clothing, accessories, climbing gear and workshop garments; the makeup wagon includes a vanity, cosmetics and hand-care equipment. Couplers, service panels, drainage, safety hardware, sliding decks, clearances and repeated wear should make these modules read as usable railway equipment rather than decorative capsules. Windows in intimate wagons may be absent, frosted, curtained or oriented only toward the private hall and platform.

A typical morning sequence is:

1. A breakfast service robot delivers a proper breakfast after the resident orders it on a mobile device.
2. The resident eats while looking across the fjord or cave and queues the day's train connections.
3. The bathing wagon arrives with a warm pool, sauna, shower and towels.
4. The trainset advances or the next module slides into place: wardrobe, then makeup.
5. The resident chooses clothing and applies the signature eyeliner while ordinary batch trains and freight movements continue far beyond the private block.

The detailed dimensions, rail topology and docking rules remain governed by [Railway](06_TRANSPORTATION.md#railway). A Daily Closeups prompt should repeat only the scene-critical geometry needed to keep a visible track legible.
