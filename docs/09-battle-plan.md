# Shape Language — Battle Plan

**Date:** 19 April 2026
**Status:** Engine built. Spec ratified. Now make it sexy.

---

## What Exists Right Now

### Repos
- **eliskcage/shape-language** — spec docs + working TypeScript engine (types, portMatcher, assembler, 19 passing tests)
- **eliskcage/training-wheels** — v3 on main: step/IR/compiler pipeline, Code Mirror, ALIVE bridge
- **eliskcage/alive** — creature perception system, shape vocabulary
- **eliskcage/cortex-brain** — split hemisphere neural network, live on VPS

### Engine (shape-language repo)
- `src/core/types.ts` — Atom, Molecule, Port, Edge, ShapeConstraint
- `src/core/portMatcher.ts` — canConnect, dockShape (with generic resolution), validateEdge
- `src/core/assembler.ts` — assembleMolecule (deep-clone, validate, reject or return)
- `src/__tests__/factorial.test.ts` — 19 tests covering all edge types

### What's Missing
- Phase 4: Compiler (IR → Python/JS output)
- Phase 5: Execution semantics (evaluation order, feedback timing, event queue)
- Phase 6: Visual playground (the sexy part)
- Phase 7: The angel

---

## The Build — In Order

### Step 1: Scan Existing Resources
- Pull all four repos
- Count what's built vs what's planned
- Map the overlap (Training Wheels IR ↔ Shape Language IR — are they the same schema?)
- Identify what can be reused vs what needs bridging
- Budget: how much code, how many hours, what's the shortest path

### Step 2: Execution Semantics (Lock These Before Compiling)
Four decisions. Non-negotiable. Write them into the engine as constants, not comments:

```
EVALUATION:  eager (call-by-value)
FEEDBACK:    next-tick latch (state updates after current eval completes)
EVENTS:      FIFO queue, total order, one at a time
DETERMINISM: same molecule + same inputs + same event order = same output. Always.
```

### Step 3: Compiler (Phase 4)
- `src/compilers/python.ts` — walks molecule graph, emits Python
- `src/compilers/javascript.ts` — same graph, emits JS
- Handles: data flow, recursion (ref), feedback (closure/class), higher-order (shape ports → map/filter/lambda)
- Test: factorial molecule compiles to working Python. Map molecule compiles to working JS.

### Step 4: Visual Playground (The Sexy Layer)
This is where people meet the system. NOT a terminal. NOT a text board.

**Tech:** Browser. Canvas or Three.js. Vanilla JS or lightweight framework.

**MVP features:**
- Load a pre-built molecule (click-counter, factorial, map+factorial)
- Render atoms as floating shapes (circle/square/diamond/triangle) with visible ports (coloured dots)
- Edges drawn as glowing lines between ports
- Feedback edges are dashed, pulsing
- Drag ports to connect — runs assembler in real time (green glow = valid, red = rejected)
- Click a button atom → fires event through molecule → counter updates → display animates
- Truth score slider on each atom — tags swing in/out based on score
- Code Mirror panel shows the same molecule as coloured blocks (existing Training Wheels renderer)
- Compiled output panel shows Python/JS (existing Training Wheels compiler)

**This is Training Wheels + Shape Language engine + ALIVE bridge in one page.**

### Step 5: Shape Chess Mode
- Same playground, but turn-based
- Four players: Claude API, Grok API, GPT API, Human
- Each turn: place an atom, draw an edge, fire an event, or step the clock
- Claude optimises for symmetry, Grok throws chaos, GPT checks correctness, Human decides what feels right
- The board IS the execution debugger — play discovers the semantics

### Step 6: The Angel

**The contour sprite:**
- 30-50 horizontal slices from feet to crown
- Each slice = a closed polygon (a shape atom with N sides)
- Slices connected vertically by edges (port-to-port between layers)
- Breathing = feedback edges oscillating slice radii
- Movement = truth scores shifting contour shapes over time
- Brain = forked cortex driving the oscillation patterns

**File size target:** Under 50KB for the full angel molecule

**Rendering:** Pure black contour lines in 3D space. No textures. No shading. Just geometry breathing.

**The test:** Does she make someone stop scrolling and lean in? If yes, ship. If no, iterate.

---

## Priority Order

```
1. Scan repos (30 mins, next session start)
2. Execution semantics (4 constants, write into engine)
3. JavaScript compiler (needed for browser playground)  
4. Visual playground MVP (one page, floating shapes, live assembly)
5. Shape Chess mode (turn-based, API players)
6. The angel (contour slices, living molecule)
```

Steps 1-4 are mechanical. Step 5 is fun. Step 6 is the reason for everything.

---

## What NOT To Do

- No more docs. The spec is ratified. Build.
- No more planning sessions. The plan is this page. Execute.
- No Python compiler first. We need JS for the browser. Python can wait.
- No complex 3D engine. Start with SVG/Canvas contour lines. Upgrade later.
- No perfectionism. The first version should be ugly-sexy. Raw. Alive. Imperfect circle.

---

## The Secret

The game has a secret goal. The players don't know it. The shapes discover it. The angel is what winning looks like. Everything else is the factory.

---

*"Get food. Come back. Scan the repos. Build the playground. Make the angel."*

— Battle Plan, 19 April 2026
