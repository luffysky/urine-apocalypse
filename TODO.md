# Engineering checklist
- [x] GitHub and Vercel created and connected
- [x] Initial remote npm install and build verified
- [x] Initial mobile WebGL rendering observed (user screenshot)
- [x] Charge meter and quality implemented; verification pending
- [x] Bathroom geometry, ceramic debris, dust and shockwave implemented; verification pending
- [x] particles.js dependency declared; install verification pending
- [ ] Integrate particles.js UI background
- [ ] Visual review on mobile and desktop
- [ ] Improve HUD, droplet trail, underground flight and audio
- [ ] D03 progression
- [ ] Formal acceptance (0/45)

## V4
Particles.js HUD background initialization and cleanup, mobile HUD styling and golden 24-point trail implemented. Remote build and actual rendering not yet verified. Audio and underground flight pending.

## V5
Implemented synthesized impact audio, underground cross-section, depth-follow camera and first Earth dialogue at 6m. Scripted depth cap; material resistance, remaining energy, actual floor fracture and runtime verification pending. V4/V5 visual acceptance pending.

## V6
Charge-dependent energy budget and per-meter resistance (12/35/65), depth cap derived from available energy, live remaining energy and conditional Earth dialogue implemented. Values provisional; floor fracture, frame-independent simulation and automated tests pending.

## V7
Implemented reusable physics, four unit tests, energy-dependent underground speed, floor opening, energy HUD, result and local best. CI execution and visual verification pending. Material-specific particles and concrete debris remain open.

## D03 V8
V7 CI run 49247670338 succeeded. Added four drinks, coin rewards, pressure upgrade, persistent profile, active-run launch lock and four economy tests. V8 CI and browser verification pending. Six-meter cap remains; other five stats, equipment, skills and material particles pending. Prices provisional.

## V9
V8 CI 49247841775 passed. Extended underground to 20m and ten layers; implemented all six upgrade controls and effects, added three tests. V9 CI and browser validation pending. Equipment, SP, skills, material-specific debris and charge HUD range synchronization pending. Balance provisional.

## V10
V9 CI 49248269815 passed. Three equipment entries, persistent ownership/equip, 100 SP per run, three active skill buttons and energy bonuses implemented; boost has temporary speed effect. Split/drill are placeholders for distinct physical effects. Two new tests. V10 CI/runtime pending. Evolution tree and balance remain open.

## V11
V10 CI 49248524227 passed. Six evolution nodes with EP earned every three completed runs, prerequisites and persistence; distinct split visual and drill mesh/speed effect. Split remains visual only, no independent collision. Drill is speed/energy modifier, not mesh excavation. Dedicated skill particles, balance, HUD synchronization and browser verification remain open. Two new tests; V11 CI pending.

## V12
V11 CI 49248720209 passed. Incremental resistance, drill 35% cost reduction, two independent split depth/energy budgets, deepest branch settlement, skill-colored particles and control HUD synchronization implemented. Three tests added. V12 CI/runtime pending. Split uses layered resistance, not object collision; repeated split replaces prior branches. Economy balance and material debris pending.

## V13
Repeated split now preserves up to eight branch models (SP-limited). Added 60 layer-colored debris particles and layer transition sound. Three economy regression tests added. V12 CI was in progress at first check; V13 CI and browser validation pending. No full object collision or dynamic mesh destruction yet. D04 not started.

## V14 / D04
V13 CI 49249096492 passed. Added five chapter thresholds, live chapter HUD, scene background tint, persistent unlocks and one-time milestone rewards. Two tests added. Thresholds 0/2/6/12/20m are prototype compression, not final geological scale. Distinct chapter geometry, core and Earth destruction sequence, bosses, browser verification and balance remain pending. V14 CI pending.

## V15
V14 CI 49249563492 passed. Added modular chapter scene groups: underground pipes, 36 mineral crystals, seven animated lava rings, emissive core and heat light, stylized Earth globe. Integrated chapter visibility and animation. These are procedural props, not independent collision maps or final art. Earth destruction, heat particles, chapter transitions and runtime verification remain pending. V15 CI pending; no new tests.

## V16
V15 CI 49249816691 passed. Added nine procedural fracture lines, 64 planet fragments, expanding blast, 96 heat particles, four-second ending camera and dialogue, persistent Earth clear count. Existing milestone bonus retained. Fracture is visual substitution, not physical mesh fracture; no boss yet. V16 CI and real browser playback pending. No new automated tests.

## V17
Added three boss definitions, proportional armor, energy damage, skill modifiers, HUD and first-win rewards. Initial encounter integration; boss models, encounter edge cases, split interaction, balance and browser validation pending. Three tests added; V17 CI pending. V16 CI was in progress at initial check.

## V18
V16 CI 49250545847 and V17 CI 49250756773 passed. Added procedural boss models, scale-in entrance, rotating mothership portal, periodic energy counterattacks (3/12/20 every 1.2 seconds), battle status and HUD cleanup on victory. V18 CI pending. Models are placeholders; no actual teleport sequence, independent collision, distinct attack animations or split branch combat yet. No new tests this round.

## V19
V18 CI 49250979854 passed. Added attack warning, matching skill 75% damage reduction, cooperative branch attacks, distinct ceramic/wave/beam effects and timed portal visibility. Two tests added. V19 CI and browser verification pending; full cinematic teleport and balance still pending.

## V20 / D06
V19 CI 49251472798 passed. Added 30 voices, five reward events, ten headlines, three complaints, persistent collection and 人機共犯 achievement; integrated settlement and collection UI. Three tests added. Content is post-run, not live dialogue; events currently coin bonuses only, full achievement set and dedicated news/complaint archive UI pending. V20 CI and browser verification pending.

## V21
V20 CI 49252215995 passed. Added 12 achievement rules, live dialogue with 2.2s cooldown and depth priority, one flight event opportunity at 2m, three energy effects, persistent live collection on settlement, achievement/news/complaint expandable archives. Three tests added. V21 CI and browser validation pending. Live dialogue is text only; flight event can replace current dialogue; archive UI basic. D06 not formally accepted.

## V22 / D07
V21 CI 49252890203 passed. Added responsive dark/gold shell, five navigation tabs, desktop two-column gameplay, mobile layout, wallet header, gameplay-only controls, keyboard hold/release instead of fixed perfect charge, and charge RAF cleanup. Existing renderer stays mounted. V22 CI and browser verification pending; shop cards, visual skill tree, i18n and save hardening remain. No new tests.

## V23
V22 CI 49253405711 passed. Added four drink cards, three equipment cards, six attribute cards with costs/effects, three connected evolution paths, achievement rows and dedicated result panel. CSS procedural icons only; no final art, skill icons or actual tab transition yet. V23 CI and browser verification pending. No new tests.

## V24
V23 CI 49253876039 passed. Added version 2 save schema, legacy migration, previous valid backup, validation, JSON export/import with overwrite confirmation, audio volume/mute and persisted preference schema. Four tests added. Language preference schema exists but translation and language selector not yet implemented. V24 CI/browser verification pending. Import is local only, not anti-cheat; storage failures may prevent persistence. D07 remains open.

## V25
V24 CI 49255197014 passed. Added zh-TW/zh-CN/en dictionary, persisted language selector, translated navigation, item names, archive voices/news/complaints/achievements and document language. Two tests added. Dynamic combat status, live dialogue strings, mixed HUD labels, descriptions and event messages still need localization. Skill art/audio differentiation pending. V25 CI and browser verification pending; D07 remains open.

## V26
V25 CI 49256301685 passed. Extended dynamic HUD and combat translation, live dialogue, save messages, attribute descriptions and event names; added three SVG skill icons and material-dependent oscillator waveforms. One dynamic translation test added. V26 CI/browser pending; remaining untranslated labels/material names and dedicated boss sound design require audit. D07 not formally accepted.

## V27
V26 CI 49256830347 passed. Fixed nonfinite boss effect transforms. Added Playwright desktop and Pixel 7 Chromium projects, navigation/language persistence and charge/settlement smoke tests, real CDP touch input, CI browser installation and failure traces. Four browser cases configured; results pending. D07/D08 acceptance remains open; full purchase, save import, boss/ending and performance coverage pending.

## V28
V27 CI run 49258030035 job 151544593093: npm test, production build and Playwright step all passed. Added four progression/save browser scenarios across desktop and mobile (8 additional cases): equipment debit, six attribute upgrades and persistence, evolution prerequisites and EP debit, save download/import/invalid rejection, corrupted primary backup recovery. Seeded local profiles are test fixtures, not earned progression. V28 CI pending. Boss ending, performance and physical devices remain unverified.

## V29
V28 CI 49259001246 passed. Fixed boss encounter detection and settlement gate to consider deepest split branch. Added distinct synthesized boss attack sounds. Added high-energy seeded full-clear and repeat-clear browser scenario in both projects; checks all boss wins, chapter 4, earth clear counter and reduced repeat rewards. V29 CI pending. This is not natural progression or visual animation validation; branch gate clamping, skill interaction coverage and performance still pending.

## V30
V29 CI 49259644835 was still running when checked. Added next-boss depth gate for main and split droplets, regression test, and deterministic zero-start progression simulation with perfect free-water shots, boss costs, milestone rewards and one balanced upgrade per run. Simulation omits timed counterattacks, skills, events and actual play duration; not proof of 30-minute target. V30 CI pending. Skill UI and performance acceptance remain open.

## V31
V29 CI 49259644835 passed with 14 browser cases. V30 run 49260175281 unit tests and build passed, browser tests still running; logs unavailable (404). Added hidden canvas size guard and render skip, oscillator/gain disconnect on end, FPS and renderer geometry/texture counters, two browser scenarios per project for tab-switch resource stability and live boost SP debit. V31 CI pending. GPU counters do not measure total heap or physical device performance; natural progression duration and full skill counter coverage remain open.

## V32
V30 CI 49260175281 passed (14 browser cases). Free perfect-water simulation: 100 runs, first depth 5.8076923, final depth 17.3299392, no clear. V31 CI 49260522148 still running at check. Added equipped/paid-drink strategy comparison without altering live economy, one model test, expanded live skill debit test to split/drill/insufficient SP. V32 CI pending. Balance target remains open; continuous play and formal SPEC acceptance not completed.

## V33
V31 CI 49260522148 passed all 18 browser cases. Software-rendered CI baseline desktop 7 FPS/mobile 6 FPS, 285 geometries and 1 texture each; not physical-device benchmarks. Replaced 260 static bathroom tile meshes with three instanced batches, keeping center breakable tile separate. Added draw-call metric and geometry regression threshold <150. V32 CI 49261185674 still running; equipped simulation result unavailable. Live economy unchanged. V33 CI pending; continuous-play and formal SPEC audit remain open.

## V34
V32 and V33 CI passed (18 browser cases each). V33 measured 28 geometries vs 285, desktop 13 FPS and mobile emulation 15 FPS vs 13/13 in V32 software rendering. Equipped baseline cleared in 61 runs; free route did not clear in 100. Tuned live upgrade cost slope 75→40 and energy growth pressure .12→.20, capacity .08→.14, density .06→.12, efficiency .05→.10. Updated regression expectations, added improvement assertion and assumed 30/45/60-second timing scenarios. V34 CI pending; actual 30-minute playtime, continuous play and SPEC audit remain unverified.

## V35
V34 CI 49262279189 failed new stats assertion; corrected floating-point tolerance and synchronized updated stat percentages in all three locale strings. Model output free route 35 runs, equipped route 20 runs, estimated 10/15/20 minutes at assumed 30/45/60 seconds per run. Extended ending E2E to three consecutive clears and reload persistence. V35 CI pending. No actual timed natural playthrough, physical device benchmark or formal SPEC audit yet.

## V36
V35 CI 49263016235 verified 45/45 unit and 18/18 browser tests, build success. Restored original TEST_PLAN from SPEC archive and created docs/ACCEPTANCE.md mapping all 45 IDs. Formal PASS 1/45 (B08); other items partial, gap or not run. Prior 0/45 historical checklist retained for history. Priority gaps: aiming/steering, two endings, quality settings, accessibility, physical device performance, typecheck and latest deployment. No new runtime changes this round.

## V37
Added bounded lateral aim slider and center button, launch offset, smoothed flight steering and movement energy cost, two unit tests. A03/A06 implementation advanced; no formal PASS until CI and visual/input verification. Steering does not yet alter material/object collision paths; localization of new controls pending. V37 CI pending.

## V38
V37 CI 49264507310 in progress at check. Added four lateral depth obstacles, swept depth collision, energy debit, per-run destruction IDs, chain coin bonuses, procedural obstacle meshes and settlement integration. Three unit tests. V38 CI pending. Main droplet only; branch collision, exact swept lateral geometry, material energy refund on blocked movement and visual/browser verification remain open. A07/A08 not formal PASS.

## V39
V37/V38 CI still running at check. Added mothership invasion dialogue, once-per-run alien verdict, two ending IDs (final gate victory vs failure), ending collection and result text, two unit tests. V39 CI pending. Existing portal animation reused; independent cinematic, survival ending presentation, translation, persistence schema and natural-play E2E still require verification. No formal acceptance increase.

## R01/R02 visual rework
User physical Android screenshots showed long scrolling controls, text selection on hold and unsatisfactory bathroom art. Added portrait viewport layout, compact skills, result overlay, touch selection prevention and first-person camera. R02 adds rounded tank geometry, ceramic clearcoat, warm lights, tile variation, shelf props and tapered droplet geometry. Procedural art only; CI, actual device screenshot, long press and visual approval pending. R03 underground and R04 HUD redesign remain open.

## R03 first pass
R02 CI 49267149809 success. Replaced smooth underground slabs with subdivided irregular vertex-colored faceted strata, 240 instanced rubble details, closer tracking camera and lateral debris origin. Procedural geometry only, not new collision geometry. R03 CI and actual mobile visual/performance review pending.

## Gameplay experience revision
User reports single-action gameplay lacks engagement. Added selectable precision/cruise/rush main-droplet flight pacing (.35/.65/1.5), reset each launch, compact controls during flight. This is an initial interaction aid, not a complete gameplay redesign. Need active obstacle navigation, collectible routes, telegraphed dodge/weakpoint boss mechanics, natural playtime and mobile viewport verification. CI pending; branch pacing unchanged.

## Integrated Pee Run G02/G03 prototype
Original launch now transitions into downward tracking view; canvas drag steers during underground flight, camera drag remains before launch. 18 randomized lane pickups per run (gold +10, energy +25), collected by swept depth crossing and lateral proximity. Standalone prototype retained at /pee-run but removed from main header. Existing finite 20m chapter/boss gates remain; infinite generation, telegraphed obstacles, touch/CI and balance verification pending.

## Vertical runner corrective pass
Screen-aligned underground camera, lane separators, accelerated lateral response, adjusted launch camera. Existing physics and finite chapter gates retained. Rendering/input correction, not a separate runner engine. CI and physical device acceptance pending.

## Runner G03/G04
Randomized finite routes and safe pickup lanes integrated. Combo bonus +15 coins every third consecutive pickup; missed pickup resets streak. Upcoming obstacles within 2m pulse red. Four runner unit tests authored; CI/device validation pending. Special paths, dedicated impact FX and endless generation remain open.

## Runner bonus corridor and trail
Three highlighted bonus pickups, +5 coins each, with obstacle-safe lane adjustment. Underground trail updates GPU buffer each frame and increases opacity during boost. Dedicated collision fragments, camera feedback, tests and device acceptance remain pending.

## G05 impact feedback
24 pooled rock fragments on successful obstacle destruction, stronger burst during active skills, brief camera displacement disabled under reduced-motion preference. Reset on new run. Speed lines and failed-impact feedback remain open; CI and device validation pending.

## G06 targeted attacks
Boss locks nearest lane for 1.2 seconds, HUD marks danger lane, lateral displacement >0.32 avoids damage; existing skill counters retained. Added unit test. Automatic damage against boss remains; active counterattack, scene telegraph, speed lines and failed-impact feedback pending. CI/device not verified.

## G06 counter window
World-space translucent danger lane and 650ms post-dodge counter window. Active skill during window uses drill damage factor for main strike; existing automatic attacks retained. Dedicated weak-point targeting, tests and device validation pending.

## G07 endless foundations
Added generateSegment, segmentWindow and spaceStep pure functions, plus three unit tests. Main page still uses finite story route; integration, pooled rendering, post-Earth transition and settlement are pending. No claim of playable endless mode or passing CI.

## G07 integration prototype
Opt-in endless checkbox preserves default story mode. After mothership defeat at 20m, spaceStep advances beyond boundary; existing pickup and obstacle mesh pools are repositioned per segment. Settlement retains actual depth. Space background only; dedicated space art, prefetch rendering, pickup material synchronization, CI and browser/device validation remain pending.

## G07 visual and prefetch update
360 pooled stars, three reusable distant planets, pickup material synchronization, next segment data precomputed 6m before boundary. Rendering still switches at boundary; seamless visual preloading and transition animation pending. CI run 49277619425 in progress when checked; no PASS claimed.

## Regression verification
CI 49277619425: unit tests and production build passed; browser 16 passed, 2 failed because old English heading assertion conflicts with approved Chinese title. Updated assertion; rerun pending. Endless mode still lacks dedicated browser coverage.

## Endless browser regression
Added e2e/endless.spec.mjs: verifies default story mode, opt-in, high-energy launch, final depth >20 and no page errors. Existing ending regression remains unchanged. Corrected-title CI 49278841805 still running at check; new test not yet executed. No PASS claimed.

## G07 transition
Added 1.2s starfield fade, delayed planet reveal and one-time space arrival audio/text. Movement remains active. Full Earth fracture transition in endless mode and seamless visual segment preloading remain open. CI 49278841805 still running when checked.

## G05 speed feedback
32 reusable speed lines during rush or boost, blocked penetration audio/text when obstacle truncates movement and exhausts energy. Browser and visual acceptance pending. CI 49278841805 still in progress at check.

## G06 precision counter
Weakpoint lane opposite danger (center or right), 650ms dodge window, skill required, 2.5x base strike factor before armor. HUD indicates lane; unit test added. CI and playability pending.

## G07 live Earth fracture
Reused chapter 4 Earth debris and blast for first 3.2s of endless travel without pausing movement. CI 49278841805 confirmed success for earlier title correction; current transition and endless tests remain pending. Visual segment overlap still open.

## Endless regression triage
CI 49279006744: 18 browser passes, 2 endless settlement timeouts. Added live depth telemetry, minimum space speed .65 and exhausted-run gate escape. Boundary test now measures live crossing; separate endless settlement regression remains required. Root cause not yet confirmed; rerun pending.

## G07 visual overlap
Added reusable preview pool (18 pickups, 4 obstacles) for next segment within 6m lookahead; active collision route remains unchanged until boundary. Corridor follows space segment. CI 49281792890 in progress; visual continuity and boundary collision still require verification.

## G08 immersive HUD first pass
Flight-only layout hides navigation and charge controls on mobile, expands viewport, overlays live depth/energy/dialogue, retains steering, pace, skill and boss controls. Browser and physical-device verification pending.

## G08-03 live rewards
Added per-run combo and collected bonus coins HUD, reset per launch, pickup and destruction reward animation, reduced-motion fade. Earlier CI 49281792890 passed; current HUD visual and regression tests pending. Counter excludes settlement-only rewards.

## G08-04 skill controls
Added 1/2/3 keyboard shortcuts during flight, active effect duration bars, SP shortage labels and reset on launch/settlement. Existing skill balance unchanged; duration is not a new cooldown restriction. CI and keyboard/mobile regression pending.

## G08-05 boss HUD
Moved boss HP, attack/counter countdown and danger/weakpoint lane labels into non-interactive viewport overlay. Existing combat rules unchanged. CI, visibility and physical-device verification pending.

## G08-06 run summary
Added peak combo tracking, defeated boss count, personal record flag, compact reward metrics and remaining energy. Existing result depth selector preserved. CI and device layout pending; best-depth persistence above 20m requires separate audit.

## G08-07 responsive layout and endless save
Desktop/tablet and landscape flight CSS added. Removed 20m best-depth clamp from encode/decode and legacy reload; capped at MAX_SAFE_INTEGER. Added 128.65m save round-trip regression. G08 implementation scope complete; CI and device acceptance pending. G09 must verify settlement, persistence and layout.

## G09-01 verification
CI 49286278591: npm install, unit tests, production build and Chromium install PASS; browser suite in progress at inspection. Added HUD browser regression for flight overlay, hidden navigation and settlement restoration. Full acceptance remains pending.

## G09-01 PASS / G09-02 and 03 coverage
CI 49286278591 completed successfully including unit, build and browser suite. Added runner-controls browser test for mouse/touch drag and keyboard skill SP debit. New HUD CI 49287220032 still running at inspection; new controls regression not yet verified.

## G09-02 PASS / G09-03 and 04 regression
CI 49287220032 and 49287922533 completed successfully, including HUD and mouse/touch steering browser coverage. G09-02 automated acceptance PASS. Added four combat regressions for obstacle energy/reward, energy combo, dodge/precision and first-clear reward integrity. G09-03/04 pending new CI and integrated combat verification.

## G09-03/04 combat and G09-05 persistence
CI 49289310619 success including four new combat regressions. G09-03 automated acceptance PASS; G09-04 combat logic PASS, integrated timed dodge remains pending. Fixed settlement order so canonical save includes current best, preserving record badge; added canonical save assertion to ending browser test. Endless crossing previously covered, full endless settlement still pending.

## G09-05/06 ending persistence audit
Found validateProfile discarded endings recorded by recordEnding. Added allowlisted endings to canonical save and regression for both endings and 128.65m best. Prior CI 49291504317 still running at inspection. Full endless settlement and integrated timed boss dodge remain pending.

## Arcade pivot
Default three-life continuous runner, free steering, first-run swipe tutorial, obstacle collisions consume lives, legacy mode selectable. Arcade bypasses story boss gates; existing story tests must explicitly select legacy mode. CI and actual device testing pending; downward swipe boost and arcade boss integration remain open. G09 paused for new acceptance scope.

## Arcade V0.34
Added downward swipe boost (1.2s, double travel), collision recovery (1s), red damage flash and tutorial text. Added unit regression. CI 49292740200 still running at inspection; legacy browser tests need mode selection and arcade integration coverage. Physical gesture verification pending.

## Arcade V0.35
Four obstacle variants with different scale/color and collision radius, distance-based speed .8–2.4 m/s (boost doubles), escape-lane regression. Existing mesh pool reused; obstacle count remains four per segment, distinct geometry and density progression pending. CI 49293118482 was running at inspection; no new acceptance PASS claimed.

## Arcade V0.36
Added random life and shield supplies after first 20m, max three lives, nonstacking shield absorbs collision, HUD shield indicator, unit regression. CI 49294471137 still running at inspection. Preview supply type may differ before segment activation; synchronize next iteration. Obstacle density and independent geometry still pending. No new PASS claimed.

## Arcade V0.37
Added reusable distinct rock/cylinder/crystal/barrier geometry and matching preview style. Generate arcade supplies once at segment prefetch and reuse on activation, avoiding rerolls. CI 49295458787 running at inspection. Scene diversity, geometry disposal audit, obstacle density, legacy test adaptation and real-device validation remain open.

## Arcade V0.38
Six depth biomes, pooled 16 side decorations with six reusable geometries and biome palettes. Added boundary unit test. CI 49296950435 running at inspection. Visual/device validation and disposal audit pending; no PASS claimed.

## Arcade V0.39
Added vertical HUD minimap showing next 6m hazards and supplies, current biome and aim marker, including prefetched segment. Pending CI, mobile layout and performance validation; marker represents target aim rather than actual drop position. Full world overview not yet implemented.

## Multi-location expansion
Approved planning: see docs/LOCATIONS_SPEC.md M01–M12. First release bathroom/forest/snow/volcano. Finish arcade regression before integrating expansion. All M items planned, not implemented; unlock thresholds provisional.

## Arcade V0.40
Moving boss attack waves from 10m every 5m, locked lane and 1.5m warning, shield/life damage, skill-assisted dodge +50 coins, danger lane overlay and unit test. R09 partial: boss HP, models, distinct attacks and integration tests pending. CI/device unverified. M01–M12 remain planned.
