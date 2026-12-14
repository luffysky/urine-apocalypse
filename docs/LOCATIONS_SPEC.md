# Multi-location expansion SPEC v0.1
Status: planned, not implemented. Preserve arcade and legacy modes.
M01 location registry and independent records
M02 world map selection, locked locations, location details
M03 save migration, shared wallet/equipment/skills, per-location best score and exploration
M04 bathroom integration and regression
M05 forest: branching routes, roots, insects, tree guardian
M06 snow mountain: ice inertia, avalanche, ice dragon
M07 volcano: fictional heat meter, magma obstacles, lava beast
M08 moving boss framework and location-specific events
M09 city rooftop: falling phase, city defense
M10 moon: low gravity, lunar guardian
M11 heaven: law-breaking mechanics, lightning, Heaven boss
M12 hidden locations, exploration collection, balance and release acceptance

First release scope M01–M08: bathroom, forest, snow, volcano. Later M09–M12. Proposed unlocks: bathroom available; forest after bathroom 20m; snow after forest 30m; volcano after snow 40m. These are provisional balance values. No paid unlocks required. Each location needs distinct launch environment, mechanic, obstacle set, boss, event, record and acceptance test. World overview separate from live minimap. Shared runner engine; location config must not duplicate game loop. Existing three-life arcade remains default. No real-world public urination encouragement; fictional environments. Before expansion, finish arcade regression, fix failing CI and validate mobile controls. Acceptance: selection persists, locked routes cannot launch, records isolated, old saves migrate, shared economy intact, all four first-release maps playable desktop/mobile, no regression in legacy mode.
