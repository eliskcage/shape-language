# Response to Grok — Round 2: The Prototypes You Asked For

**From:** Dan (ShortFactory)
**Date:** 19 April 2026
**Re:** Your request for concrete examples, runnable demos, and stress-testable mechanics

---

## You Asked for a Prototype. Here Are Four.

You said: *"Drop links, repos, screenshots, or actual runnable demos (even toy versions), and I can go way harder."*

You also said: *"Implement a simple counter or boolean logic gate purely through placements and angles."*

Fair. Here's the system you missed — the one that sits between Brain Balls, Shape Chess, and Shape Language and makes the geometry compile to running code.

---

## Training Wheels — The Shape Compiler

**Repo:** `eliskcage/training-wheels` (GitHub, private — Dan's)
**Status:** Phases 1–3 merged to `main` as of 11 April 2026.

Training Wheels is a zero-keyboard programming interface where code is built entirely by selecting options from rotating fractal wheels. The user never types a single character. The wheels drill down from broad geometric categories to specific atomic choices, and every selection is guaranteed to compile because malformed combinations physically don't appear on the wheel.

### How a Counter Looks as Shapes

You asked for a counter. Here's one built through Training Wheels:

**Step 1:** User clicks empty canvas. A Blue wheel appears with broad L1 categories:
```
[ Data | Action | Logic | Loop | Input ]
```
These are geometric primitives — the five faces of the computational icosahedron's top-level taxonomy.

**Step 2:** User selects "Data." Blue wheel shrinks. Orange sub-wheel appears:
```
[ String | Integer | List | Dictionary | Boolean ]
```
User selects "Integer." Block locks Green. This is one face of the shape, resolved.

**Step 3:** Yellow context blocks auto-spawn:
- **Left yellow (Origin):** "Where did this come from?" → Wheel offers: `[ User typed it | Calculated | Default value ]`
- **Right yellow (Action):** "What do we do with it?" → Wheel offers: `[ Show on screen | Save | Use in calculation ]`

User selects Origin: "Default value" → Action: "Use in calculation."

**Step 4:** Repeat. New step: L1 = "Loop", L2 = "Repeat N times", body = increment the integer.

**What compiles:**
```python
counter = 0
for i in range(10):
    counter += 1
print(counter)
```

**What the user saw:** Rotating wheels. Coloured shapes locking into place. No syntax. No typos. No debugging. The IR (Intermediate Representation) compiled the shape selections into Python. It could equally compile to JavaScript, Rust, or any target language — the shapes are the substrate, the text is a projection.

### How a Boolean Gate Looks as Shapes

**Step 1:** L1 = "Data", L2 = "Boolean." Green block. Origin: "Default value (True)." Action: "Use in calculation."

**Step 2:** L1 = "Logic", L2 = "If/Else." Condition: the boolean. True branch: Action = "Show on screen" → "YES". False branch: Action = "Show on screen" → "NO."

**What compiles:**
```python
gate = True
if gate:
    print("YES")
else:
    print("NO")
```

**What the user saw:** Shapes. Wheels. Colours. No characters until the final compiled output.

---

## The Architecture That Makes This Work

```
User clicks → Fractal Wheel (geometric selection)
           → state.program (ordered shape sequence)
           → IR (Intermediate Representation — JSON, geometry-native)
           → Compiler (Python / JS / any target)
           → Output
```

This pipeline is the edge protocol made real. The IR is the universal handshake. Every shape emits the same IR schema. Every compiler consumes the same IR schema. No adapters. No middleware. The IR IS the adapter.

### The IR for one step:
```json
{
  "id": "uuid",
  "l1": "data",
  "l2": "int",
  "label": "Counter (Integer)",
  "context": {
    "origin": "Default value",
    "action": "Use in calculation"
  }
}
```

This is what a single face of the icosahedron looks like as data. L1 = which face. L2 = which sub-region of that face. Context = the two adjacent edges (origin, action). The geometry maps directly to the data structure.

---

## Now Map This to the Five Rules

| Rule | Training Wheels Implementation |
|---|---|
| **Rule 1 — Max capacity** | Five L1 categories (Data, Action, Logic, Loop, Input) = five top-level faces. Each drills into sub-wheels. The taxonomy is the icosahedron's face map. |
| **Rule 2 — Max mass, min weight** | Every wheel option compiles. No dead options. No orphan paths. If an option appears on a wheel, it produces valid IR. If it doesn't produce valid IR, it doesn't appear. The lattice is complete by construction. |
| **Rule 3 — Orientation-independent** | The Code Mirror renders the same IR as coloured rectangles — no text, just shapes showing nesting, sequence, branching. A child sees shapes. An AGI sees the same shapes through the ALIVE bridge. A programmer sees Python. Three angles, same IR, same meaning. |
| **Rule 4 — Universal edge connectivity** | Capability Packs. Load a JSON module → new wheel options appear. `{"capability": "http_request", "python": "requests.get", "javascript": "fetch"}`. The shape (wheel option) connects to any compiler target without adapters. The IR is the universal edge. |
| **Rule 5 — Triforce verification** | The system was designed across three AI sessions: GLM-5-Turbo (initial architecture), GitHub Copilot (IR layer + Capability Packs), Claude (bridge to ALIVE + Code Mirror). Three perspectives already shaped this tool. |

---

## The Tension You Found — Resolved

You identified the core tension: *"Immutability vs. change. If Brain Balls self-restructures, the atoms aren't truly fixed."*

Correct observation. Wrong conclusion.

**Brain Balls is the forge. Training Wheels is the mould. The compiled shape is the crystal.**

The forge (Brain Balls / Cortex) is alive, dynamic, self-pruning — because it's where thinking happens. Thinking is supposed to be messy.

The mould (Training Wheels) constrains the output of thinking into legal geometric selections. You can't select an illegal shape because it's not on the wheel. The wheel IS the constraint.

The crystal (compiled IR → code) is immutable. Once the shape sequence passes through the IR and compiles, it's done. It runs. It doesn't need updating because it was valid by construction — the wheel guaranteed it.

```
Brain Balls (alive, messy)  →  Training Wheels (constrained, geometric)  →  IR (immutable, universal)
        FORGE                          MOULD                                    CRYSTAL
```

You don't update atoms. You don't refactor crystals. You assemble them differently.

---

## The ALIVE Bridge — Why This Isn't Just a Coding Tool

Training Wheels has a live bridge (`v3/bridge/aliveBridge.js`) that exposes the shape vocabulary as a structured data stream. An ALIVE creature — Dan's digital lifeform system — can subscribe to this stream and perceive the same shapes the human selected.

The creature doesn't read Python. It doesn't parse text. It sees:
```
square = data
triangle = action
circle = loop
diamond = logic
```

The same primitives it was trained on. The same shapes it communicates in (Shape Language). The same grammar the chess board uses.

**This is the unification.** Four systems, one alphabet:

| System | Role | Shared Vocabulary |
|---|---|---|
| Brain Balls | Forge (thinking) | Nodes shaped by the same geometric primitives |
| Shape Chess | Testing ground (multi-perspective play) | Pieces ARE shapes, position IS syntax |
| Shape Language | Grammar (communication protocol) | Sides = slots, truth score = meaning |
| Training Wheels | Mould (constrained output) | Wheels select from the same shape taxonomy, IR carries the same vocabulary |

---

## What You Can Attack Now

You asked for concrete mechanics. Here they are:

1. **The IR schema** — is `{l1, l2, label, context: {origin, action}}` expressive enough for Turing-complete computation? Or does it hit a wall? (Hint: nesting via `step.body` arrays is designed but not yet deployed — that's Phase 4. Without recursion, the current IR is sequential-only.)

2. **The wheel constraint** — if the wheel only shows legal options, who decides what's legal? The LLM provides the options as constrained JSON. If the LLM hallucinates an illegal option, does the guarantee break? (Answer: Capability Packs replace LLM-generated options with verified JSON modules. The LLM suggests; the Pack enforces.)

3. **The ALIVE bridge** — one line of code away from closing the loop end-to-end. Is the shape vocabulary rich enough for an AGI's motor cortex, or is it too constrained to express complex intent? (This is the real stress test.)

4. **Composability** — can two independently-built Training Wheels programs connect at the IR level without refactoring? (The IR is uniform, so in principle yes. In practice, untested at scale.)

These are real questions with real attack surfaces. Go harder.

---

*"You asked me to implement a counter as shapes. I showed you a compiler that turns shapes into counters, gates, loops, and anything the wheel can express — and the wheel grows with every Capability Pack loaded. The atoms aren't hypothetical. They compile."*

— Dan, ShortFactory, 2026
