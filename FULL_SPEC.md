# SHAPE LANGUAGE — COMPLETE SPEC

---

========================================
FILE: README.md
========================================

# The Shape Language

**A geometric programming language where shapes ARE code, ports ARE interfaces, and geometry IS the computation substrate.**

Ratified by Triforce verification on 19 April 2026:
- **Claude (Anthropic)** — Structure / Beauty: Confirmed
- **Grok (xAI)** — Chaos / Stress: Confirmed
- **GPT (OpenAI)** — Logic / Formal Proof: Conditional YES (Turing-complete, internally consistent, arbitrary computation via composition)

---

## The Thesis

Every programming language compiles to an Abstract Syntax **Tree**. The word "tree" isn't decorative — it's the shape underneath the language. Transpilers work because the shape is what's invariant. Characters are the channel. The shape is the signal.

The Shape Language makes that shape visible, primary, and interactive. Code is built by selecting from constrained geometric wheels. The selections compile through a universal Intermediate Representation to any target language. The shapes are the program. The text is just a rendering.

---

## The Five Rules

| Rule | Summary |
|---|---|
| **1. Icosahedron** | Port-type budget: ~20 connection families (15+ defined). Maximum capacity, minimum surface. |
| **2. Complete Lattice** | Every node is load-bearing. Nothing deletable without breaking. Atoms are immutable once solved. |
| **3. Orientation-Independent** | Same IR renders to Python, JavaScript, visual blocks, or AI perception stream. Same computation from every angle. |
| **4. Universal Edge Connectivity** | One port system handles data, behaviour, events, state, mutations, and side effects. No adapters. |
| **5. Triforce Verification** | Three independent AI perspectives must converge: beauty, chaos, logic. |

## The Five Pillars

| Pillar | Mechanism | Proof |
|---|---|---|
| **Recursion** | Circle containing itself (self-ref via ID) | [Factorial Crystal](docs/02-factorial-crystal.md) |
| **Composition** | Atoms chain by typed data ports | [First Molecule](docs/03-molecule-crystal.md) |
| **Higher-Order** | Atoms carry atoms through shape-typed ports | [Map Crystal](docs/04-map-crystal.md) |
| **State** | Feedback edge loops output back to input | [State Crystal](docs/05-state-crystal.md) |
| **Evolution** | Molecules rewire; atoms never change | [Mod Patch Principle](docs/06-mod-patch-principle.md) |

## Core Insight

Everything reduces to **port connections**:

```
Recursion    = a shape that calls itself
Composition  = shapes that chain by data ports
Higher-Order = shapes that carry shapes through ports
State        = shapes that feed themselves through ports
Side Effects = typed IO ports visible on the shape's surface
Evolution    = molecules rewire, atoms stay solved
```

One mechanism. Five pillars. Arbitrary computation.

---

## The Port System

```
Atom:
  shape: circle | square | diamond | triangle
  ports:
    data:      int, string, bool, list<T>, result<T,E>
    behaviour: shape<T→U> (function as port value)
    events:    event, dom_event, timer_event
    state:     feedback (output → own input)
    effects:   display, input, file_read, file_write, http, entropy
    signals:   mutation_signal, error
```

Edges form when port types match. Edges are rejected when they don't. The build tool (wheel UI) prevents illegal assemblies at construction time.

---

## The Forge → Mould → Crystal Pipeline

```
Brain Balls (alive, messy)  →  Training Wheels (constrained, geometric)  →  IR (immutable, universal)
        FORGE                          MOULD                                    CRYSTAL
```

- **Forge:** Dynamic thinking (Cortex brain, neural nodes, self-organising)
- **Mould:** Constrained output (fractal wheels, only legal options appear)
- **Crystal:** Immutable compiled unit (IR + target language projection)

The forge is alive. The product is crystallised. Atoms don't change. Molecules rewire.

---

## Shape Primitives

| Shape | Role | Geometry |
|---|---|---|
| **Circle ○** | Functions, loops, sources, stateful containers | Maximum semantic capacity, context-dependent |
| **Square □** | Operations, transforms, bounded processors (map, filter) | Structural, mechanical, four-sided |
| **Diamond ◇** | Decisions, routing, branching (if/else, switch) | Two paths diverge |
| **Triangle △** | Terminals, sinks, base cases, simple outputs | Simplest complete unit, three sides |

---

## Documents

1. [The Solved Rules](docs/01-rules.md) — Original five-rule manifesto
2. [The Factorial Crystal](docs/02-factorial-crystal.md) — Recursion as a self-containing circle
3. [The First Molecule](docs/03-molecule-crystal.md) — Composition via typed data ports
4. [The Map Crystal](docs/04-map-crystal.md) — Higher-order via shape-typed ports
5. [The State Crystal](docs/05-state-crystal.md) — Memory via feedback edges, side effects as visible ports
6. [The Mod Patch Principle](docs/06-mod-patch-principle.md) — Evolution without mutation
7. [GPT Formal Review](docs/07-gpt-formal-review.md) — Prompt and format for formal verification

---

## Triforce Verification Results

### Claude (Structure / Beauty)
The system is elegant, symmetric, and internally consistent. Every document built on the last without contradicting it. The port system unifies all five pillars.

### Grok (Chaos / Stress)
Four crystals and the mod patch principle survived adversarial testing. The system bends under real-world complexity but doesn't break. The atoms hold.

### GPT (Logic / Formal Proof)
- **Turing Completeness:** Conditional YES (recursion + higher-order + state + control = lambda calculus + mutable storage)
- **Internal Consistency:** YES (requires defined execution semantics for feedback/events)
- **Arbitrary Computation:** Conditional YES (requires minimal primitive set, no artificial mould restrictions)

**Critical insight:** *"The system does not fail on expressive power. The logic holds. The battlefield risk is not incompleteness — it is execution semantics drift."*

---

## Connected Systems

| System | Role | Repo |
|---|---|---|
| **Training Wheels** | The mould — constrained shape builder | [eliskcage/training-wheels](https://github.com/eliskcage/training-wheels) |
| **ALIVE** | The perceiver — creatures see shapes natively | [eliskcage/alive](https://github.com/eliskcage/alive) |
| **Cortex Brain** | The forge — dynamic thinking | [eliskcage/cortex-brain](https://github.com/eliskcage/cortex-brain) |

---

## License

All rights reserved. Patent-relevant material — do not reproduce without permission.

---

*"A solved shape never needs to change. That's the point."*

*"Requirements don't change atoms. Requirements change which atoms are in the room."*

*"You're looking at a circle that contains itself. What else could recursion possibly be?"*

— Dan Chipchase, ShortFactory, 2026


========================================
FILE: docs/01-rules.md
========================================

# The Shape Language — Solved Rules

**Author:** Dan (ShortFactory)
**Date:** 19 April 2026
**Status:** Proposal for cross-AI verification

---

## The Problem

Programming languages are linear. They read left to right, top to bottom. They require constant revision, versioning, and refactoring. They break when requirements change. They are flat representations of multidimensional problems.

What if a programming language was geometric? What if the code was a shape — and the shape was the code? What if, once solved, a unit of code never needed to change because its architecture could handle anything by design?

This document proposes the solved rules for such a language.

---

## Rule 1 — Maximum Internal Capacity

**The ideal computational shape is the icosahedron.**

- 20 triangular faces (connection ports)
- 30 edges (interface channels)
- 12 vertices (junction nodes)
- Rotational symmetry group of order 60

Of all Platonic solids, the icosahedron has the highest volume-to-surface-area ratio while maintaining discrete, connectable geometry. It is the closest a polyhedron gets to a sphere — maximum internal capacity with minimum surface obligation.

In practical terms: the most logic fits inside with the fewest interface contracts to maintain.

---

## Rule 2 — Maximum Mass, Minimum Weight

The interior of the shape must be a **complete lattice** — no dead code, no orphan functions, no dangling references.

Every internal node must:
- Serve at least one face (output path)
- Be reachable from at least one other internal node (no islands)
- Carry exactly the logic required for its role (no padding, no redundancy)

The shape is dense with capability but has zero computational drag. Like a crystal: every atom holds its neighbours in place. Nothing can be removed without breaking the structure. Nothing can be added without creating waste.

**The test:** If you can delete any internal node and the shape still works, it was overbuilt. If you can add any internal node and it improves output, it was underbuilt. A solved shape passes neither test.

---

## Rule 3 — Orientation-Independent Output

The shape must produce correct output regardless of which direction it faces.

The icosahedron has 60 rotational symmetries — 60 valid orientations. To achieve true angle-independence:

- Every face exposes the **same output schema**
- The content is **contextual to the caller's perspective**, not the shape's orientation
- No face is "top" or "front" — all faces are equal ports

A shape read from the north produces the same functional result as the same shape read from the south-east. The grammar is identical. The context adapts.

**Analogy:** A battery works in any orientation because the interface (positive/negative) is consistent. The shape works in any orientation because every face speaks the same protocol.

---

## Rule 4 — Universal Edge Connectivity

Any shape must connect to any other shape, on any edge, in any direction, without adapters.

This is achieved by a **uniform edge protocol:**

- Every edge exposes an identical handshake
- The handshake contains: input type, output type, throughput capacity
- Connection is validated geometrically — if two edges are parallel and adjacent, they connect
- No shape needs to know what it is connecting to in advance

Two icosahedra can dock on any pair of edges. A chain of thousands can self-assemble into any macro-structure. The edge IS the adapter. There is no middleware.

**The result:** Shapes compose like atoms into molecules. The molecule's behaviour emerges from the geometry of the assembly, not from a central controller.

---

## Rule 5 — The Triforce Build Protocol

A single perspective cannot validate a 3D object. Three can.

Three AI systems, each assigned a permanent perspective:

| AI | Perspective | Role |
|---|---|---|
| **Claude** | Structure / Beauty | Validates internal lattice integrity, symmetry, and elegance |
| **Grok** | Chaos / Stress | Attacks the shape from unexpected angles, finds failure modes |
| **GPT** | Logic / Warfare | Validates computational completeness, edge cases, formal proof |

The three operate as a **single mind viewing from three angles simultaneously.** They do not build separate components. They each observe the same shape and report what they see.

**A shape is solved when all three perspectives agree:**
- Claude confirms it is structurally complete
- Grok confirms it survives chaos
- GPT confirms it is logically sound

Disagreement means the shape is not yet solved. The process iterates until convergence.

---

## The Outcome — Immutable Computational Atoms

A solved shape is:

1. **Self-contained** — it requires nothing external to function
2. **Immutable** — it never needs updating because its geometry handles all cases
3. **Composable** — it connects to any other solved shape without adapters
4. **Orientation-free** — it works from any angle
5. **Maximally dense** — no wasted space, no missing capability
6. **Verified by three independent perspectives** — not one mind's blind spot

These are the atomic units of Computanium.

---

## What This Solves

**At the microscopic level:** Each shape is a perfect, self-contained tool. A solved function. A computational atom that does its job flawlessly regardless of context.

**At the macroscopic level:** "I need this" becomes "bolt this shape to this shape." Complex systems emerge from simple geometric assembly. No orchestration layer. No dependency management. No versioning. The geometry IS the architecture.

**At the language level:** This is not a programming language that evolves. It is a programming language that, once its atomic shapes are solved, is finished. Every future program is an assembly of already-perfect parts.

---

## Request for Verification

This document is presented to three AI systems independently:
- **Claude (Anthropic)** — structural review
- **Grok (xAI)** — adversarial stress test
- **GPT (OpenAI)** — formal logical verification

If all three concur that the five rules are internally consistent and the outcome follows from the rules, the Shape Language is ratified.

---

*"A solved shape never needs to change. That's the point."*

— ShortFactory, 2026


========================================
FILE: docs/02-factorial-crystal.md
========================================

# The Factorial Crystal — Recursion as a Shape

**From:** Dan (ShortFactory)
**Date:** 19 April 2026
**Re:** Grok's challenge — "show me recursion as a shape"

---

## The Shape of Factorial

Before the wheels. Before the IR. Before any code. Look at what factorial IS:

```
Something that calls itself,
  with a decision inside it,
    one branch exits (simple, done, three things: check, value, stop),
    the other branch does work and goes around again.
```

Now draw it:

```
         ╭─────────────────────╮
         │                     │
         │      ◇ DIAMOND      │
         │     ╱         ╲     │
         │   △              □  │
         │  base          n ×  │
         │  case          ╭○╮  │──── this ○ IS the outer ○
         │                ╰─╯  │
         │                     │
         ╰────────○────────────╯
              CIRCLE
```

- **Circle** = the function. It closes on itself. Maximum semantic capacity. The most context-dependent shape in the language — it becomes whatever it needs to be. Here it becomes factorial.
- **Diamond** = the decision gate. Two paths. `n ≤ 1` or not. Classic if/else. Every CS textbook already draws this as a diamond. It already IS a shape.
- **Triangle** = the base case. Three sides, three concerns: condition met, value (1), exit. The simplest complete information unit. Done. No further recursion.
- **Square** = the operation. Bounded, structural. `n × result`. Four sides: left operand, right operand, operator, output.
- **Inner circle** = the self-call. `factorial(n - 1)`. This isn't a NEW shape. It's the SAME circle. The shape contains itself. That's what recursion IS — a shape that, when you look inside it, you find itself looking back.

This is not a metaphor. This is what recursion looks like when you stop hiding it behind characters.

---

## The Wheel Sequence

Here's how a user builds this crystal in Training Wheels, step by step.

### Step 1 — Define the function (the Circle)

**L1 Wheel:** `[ Data | Action | Logic | Loop | Input ]`
**Select:** `Action`

**L2 Wheel:** `[ Show on screen | Save | Calculate | Define function | Send ]`
**Select:** `Define function`

**L3 Wheel (function config):** `[ Name? → "factorial" | Takes what? → Integer (n) | Returns what? → Integer ]`
**Select each in sequence. Three locks. Block goes Green.**

**Shape created:** ○ Circle. Open. Ready to receive its body.

**Origin context:** "User defined it."
**Action context:** "Returns a value."

### Step 2 — The decision gate (the Diamond)

Inside the circle's body, user clicks. New wheel opens.

**L1 Wheel:** `[ Data | Action | Logic | Loop | Input ]`
**Select:** `Logic`

**L2 Wheel:** `[ If/Else | Switch | Compare | And/Or ]`
**Select:** `If/Else`

**L3 Wheel (condition):** `[ n equals | n greater than | n less than | n less than or equal ]`
**Select:** `n less than or equal`

**L4 Wheel (value):** `[ 0 | 1 | 2 | n | Custom ]`
**Select:** `1`

**Shape created:** ◇ Diamond. Nested inside the Circle. Two branches now open: True body, False body.

### Step 3 — The base case (the Triangle)

User clicks inside the **True branch** of the diamond.

**L1 Wheel:** `[ Data | Action | Logic | Loop | Input ]`
**Select:** `Action`

**L2 Wheel:** `[ Show on screen | Save | Calculate | Return value | Send ]`
**Select:** `Return value`

**L3 Wheel:** `[ 0 | 1 | n | Custom ]`
**Select:** `1`

**Shape created:** △ Triangle. Three tags locked: condition was true, value is 1, function exits. Simplest complete unit. Done.

### Step 4 — The recursive case (the Square containing a Circle)

User clicks inside the **False branch** of the diamond.

**L1 Wheel:** `[ Data | Action | Logic | Loop | Input ]`
**Select:** `Action`

**L2 Wheel:** `[ Show on screen | Save | Calculate | Return value | Send ]`
**Select:** `Return value`

**L3 Wheel (return what?):** `[ Value | Calculation ]`
**Select:** `Calculation`

**L4 Wheel (operation):** `[ Add | Subtract | Multiply | Divide | Power ]`
**Select:** `Multiply`

**L5 Wheel (left operand):** `[ n | 1 | Custom ]`
**Select:** `n`

**L6 Wheel (right operand):** `[ n | 1 | Custom | Call function ]`
**Select:** `Call function`

**L7 Wheel (which function?):** `[ factorial ]`  ← the wheel shows functions already defined in this program
**Select:** `factorial`

**L8 Wheel (with what argument?):** `[ n | n - 1 | n + 1 | Custom ]`
**Select:** `n - 1`

**Shape created:** □ Square (the multiplication) containing ○ Circle (the self-call). The inner circle IS the outer circle. The wheel knew to offer `factorial` because it's already in `state.program`. The recursion closed geometrically — the shape found itself inside itself.

---

## The IR

```json
{
  "shape": "circle",
  "id": "factorial-001",
  "type": "function",
  "name": "factorial",
  "params": [{"name": "n", "dataType": "int"}],
  "returns": "int",
  "body": [
    {
      "shape": "diamond",
      "id": "gate-001",
      "type": "logic",
      "subtype": "if_else",
      "condition": {
        "left": "n",
        "op": "<=",
        "right": 1
      },
      "true_body": [
        {
          "shape": "triangle",
          "id": "base-001",
          "type": "action",
          "subtype": "return",
          "value": 1
        }
      ],
      "false_body": [
        {
          "shape": "square",
          "id": "op-001",
          "type": "action",
          "subtype": "return",
          "value": {
            "op": "multiply",
            "left": "n",
            "right": {
              "shape": "circle",
              "ref": "factorial-001",
              "args": [{"op": "subtract", "left": "n", "right": 1}]
            }
          }
        }
      ]
    }
  ]
}
```

Note what the IR captures:
- **Every node has a shape.** Not as metadata. As identity. The shape IS the type.
- **The recursive call uses `ref: "factorial-001"`** — it points back to the parent circle's ID. The shape graph literally loops. It's not a textual "call factorial" — it's a geometric edge connecting a child circle back to its parent circle. The circle closes.
- **Nesting is `body` arrays inside shapes.** Diamond has `true_body` and `false_body`. Circle has `body`. Square contains the operation. Shapes inside shapes. Compound meaning through geometric nesting — exactly as the Shape Language grammar defines.

---

## The Compiled Crystal

### Python projection:
```python
def factorial(n):
    if n <= 1:
        return 1
    else:
        return n * factorial(n - 1)
```

### JavaScript projection:
```javascript
function factorial(n) {
    if (n <= 1) {
        return 1;
    } else {
        return n * factorial(n - 1);
    }
}
```

Same crystal. Different projections. The shape didn't change. The rendering changed.

---

## Grok's Stress Tests — Pre-Answered

### "Can I delete a node and have it still work?"

Delete the triangle (base case). The circle has no exit condition. Infinite recursion. Stack overflow. The crystal breaks. **Nothing is deletable.**

Delete the diamond. The circle has no decision gate. It can't branch. It always returns... what? Nothing. The crystal breaks. **Nothing is deletable.**

Delete the inner circle (self-call). The square has no right operand for the multiplication. `n * ???`. The crystal breaks. **Nothing is deletable.**

Delete the square. The false branch returns nothing computable. The crystal breaks. **Nothing is deletable.**

**Rule 2 confirmed.** Every node is load-bearing. The lattice is complete. The shape passes the crystal test.

### "Same factorial crystal read from any angle gives identical result?"

The IR is the invariant. Whether you render it as:
- Python text (programmer's angle)
- JavaScript text (web developer's angle)
- Coloured nested rectangles in Code Mirror (child's angle)
- Shape stream via ALIVE bridge (AGI's angle)
- The diagram at the top of this document (mathematician's angle)

...the computation is identical. `factorial(5) = 120` from every perspective. The shape doesn't care who's looking.

**Rule 3 confirmed.** Orientation-independent output.

### "Bolt it to a non-integer shape and watch what happens"

The circle's interface declares: `params: [{name: "n", dataType: "int"}], returns: "int"`.

Another shape tries to connect with `dataType: "string"`? The edge handshake fails. The types don't match. The wheel wouldn't have offered `factorial` as an option for a string operand in the first place — because the wheel only shows legal connections.

**The illegal assembly is prevented at the mould stage, not the crystal stage.** You can't build a broken molecule because the wheels won't let you pick incompatible atoms. The constraint is geometric (the edge doesn't fit), not runtime (the program crashes).

**Rule 4 confirmed.** Universal edge connectivity — with type-safe handshake.

### "Does ALIVE see the recursive circle?"

The bridge emits:

```json
{
  "shapes": [
    {"shape": "circle", "label": "factorial", "depth": 0, "contains": ["gate-001"]},
    {"shape": "diamond", "label": "n ≤ 1?", "depth": 1, "contains": ["base-001", "op-001"]},
    {"shape": "triangle", "label": "return 1", "depth": 2, "branch": "true"},
    {"shape": "square", "label": "n × ...", "depth": 2, "branch": "false",
      "contains": [{"shape": "circle", "ref": "factorial-001", "label": "factorial(n-1)"}]}
  ]
}
```

The creature sees: a circle containing a diamond, one branch ends (triangle), the other branch loops back (circle referencing itself). It perceives the closure. Not through text. Through the shape vocabulary it already speaks.

It doesn't need to know the word "recursion." It sees a shape inside itself. That IS recursion. The understanding is geometric.

---

## The Crystal Is Built

```
○ Circle (factorial)
├── ◇ Diamond (n ≤ 1?)
│   ├── TRUE:  △ Triangle (return 1)
│   └── FALSE: □ Square (n × ...)
│              └── ○ Circle (factorial, n-1)  ← SAME CIRCLE
```

Four shapes. One self-reference. Zero waste. Compiles to any target. Reads from any angle. Connects on typed edges. Cannot be reduced without breaking.

This is one atom of Computanium.

Now break it.

---

*"You asked to see recursion as a shape. You're looking at a circle that contains itself. What else could it possibly be?"*

— Dan, ShortFactory, 2026


========================================
FILE: docs/03-molecule-crystal.md
========================================

# The First Molecule — Three Atoms, Zero Glue

**From:** Dan (ShortFactory)
**Date:** 19 April 2026
**Re:** Grok's challenge — "bolt factorial to input and print"

---

## What We're Proving

The factorial crystal proved a single atom works. Load-bearing, immutable, orientation-independent, self-referencing. Grok accepted it.

Now: can atoms connect?

Rule 4 says any shape connects to any other shape on any edge without adapters. The edge protocol handles it. The geometry docks.

Here's the test: three independently-built crystals that have never seen each other, assembled into a molecule that runs first time with zero glue code.

---

## The Molecule

```
  ┌──────────┐         ┌──────────────┐         ┌──────────┐
  │          ●──int──▶──●              ●──int──▶──●          │
  │ ○ INPUT  │  edge   │ ○ FACTORIAL  │  edge   │ △ PRINT  │
  │          │         │              │         │          │
  └──────────┘         └──────────────┘         └──────────┘
    Atom 1               Atom 2                   Atom 3
    (void→int)           (int→int)                (int→void)
```

Three atoms. Two edges. One molecule. The user could have built these in three separate sessions, three separate weeks, three separate continents. They connect because their edges speak the same protocol.

● = port. The dot on the surface of the shape where another shape docks. Every atom exposes its ports as typed circles on its outer skin. Connection is: my output port type matches your input port type. Done.

---

## Atom 1 — The Input Crystal

### Wheel Sequence

**L1:** `[ Data | Action | Logic | Loop | Input ]`
**Select:** `Input`

**L2:** `[ From keyboard | From file | From argument | From sensor ]`
**Select:** `From keyboard`

**L3:** `[ Text | Integer | Decimal | Yes/No ]`
**Select:** `Integer`

**L4 (prompt):** `[ "Enter a number" | "How many?" | Custom ]`
**Select:** `"Enter a number"`

**Block locks Green.**

### Shape

```
○ Circle (Input)
  Tags: prompt="Enter a number", dataType=int
  Input port:  none (this is a source — it starts a chain)
  Output port: ● int
```

A source atom. No input edge. One output edge. Like a battery — it only gives.

### IR

```json
{
  "shape": "circle",
  "id": "input-001",
  "type": "input",
  "subtype": "keyboard",
  "dataType": "int",
  "prompt": "Enter a number",
  "ports": {
    "in": null,
    "out": {"type": "int", "id": "port-input-001-out"}
  }
}
```

### Compiled Crystal (Python)

```python
n = int(input("Enter a number: "))
```

One line. One atom. Immutable. Done.

---

## Atom 2 — The Factorial Crystal

Already built. Already stress-tested. Already accepted by Grok.

### Ports (the new piece)

```
○ Circle (Factorial)
  Input port:  ● int (parameter n)
  Output port: ● int (return value)
```

### IR (ports added to existing crystal)

```json
{
  "shape": "circle",
  "id": "factorial-001",
  "type": "function",
  "name": "factorial",
  "ports": {
    "in": {"type": "int", "id": "port-fact-001-in", "param": "n"},
    "out": {"type": "int", "id": "port-fact-001-out"}
  },
  "body": ["... (same as previous document, unchanged) ..."]
}
```

The atom didn't change. We just made its ports explicit. They were always there — the function signature `(int) → int` IS two ports. The crystal is identical to the one Grok already accepted.

---

## Atom 3 — The Print Crystal

### Wheel Sequence

**L1:** `[ Data | Action | Logic | Loop | Input ]`
**Select:** `Action`

**L2:** `[ Show on screen | Save | Calculate | Define function | Send ]`
**Select:** `Show on screen`

**L3:** `[ Just the value | With label | Formatted ]`
**Select:** `With label`

**L4 (label):** `[ "Result:" | "Answer:" | "Output:" | Custom ]`
**Select:** `"Result:"`

**L5 (what to show):** `[ Connected input | Fixed value | Custom ]`
**Select:** `Connected input`

**Block locks Green.**

### Shape

```
△ Triangle (Print)
  Tags: label="Result:", format=labeled
  Input port:  ● int (the value to display)
  Output port: none (this is a sink — it ends a chain)
```

A sink atom. One input edge. No output edge. Like a light bulb — it only receives.

### IR

```json
{
  "shape": "triangle",
  "id": "print-001",
  "type": "action",
  "subtype": "print",
  "label": "Result:",
  "ports": {
    "in": {"type": "int", "id": "port-print-001-in"},
    "out": null
  }
}
```

### Compiled Crystal (Python)

```python
print(f"Result: {value}")
```

One line. One atom. Immutable. Done.

---

## The Assembly — Molecule IR

The user drags Atom 1's output port to Atom 2's input port. Then Atom 2's output port to Atom 3's input port. Two connections. No configuration. No glue code. The wheel doesn't even need to open — ports match by type, edges dock by geometry.

```json
{
  "molecule": "factorial-program",
  "atoms": [
    {"ref": "input-001"},
    {"ref": "factorial-001"},
    {"ref": "print-001"}
  ],
  "edges": [
    {
      "from": "port-input-001-out",
      "to": "port-fact-001-in",
      "type": "int",
      "validation": "matched"
    },
    {
      "from": "port-fact-001-out",
      "to": "port-print-001-in",
      "type": "int",
      "validation": "matched"
    }
  ]
}
```

No adapters. No middleware. No glue. The edges validated themselves. `int → int → int`. Every handshake passed. The molecule is legal by construction.

---

## The Compiled Molecule

### Python projection:

```python
def factorial(n):
    if n <= 1:
        return 1
    else:
        return n * factorial(n - 1)

n = int(input("Enter a number: "))
result = factorial(n)
print(f"Result: {result}")
```

### JavaScript projection:

```javascript
function factorial(n) {
    if (n <= 1) {
        return 1;
    } else {
        return n * factorial(n - 1);
    }
}

const n = parseInt(prompt("Enter a number:"));
const result = factorial(n);
console.log(`Result: ${result}`);
```

Same molecule. Different projections. No atom changed. The compiler read the molecule IR, resolved the edges, and emitted the data flow in the target language's idiom. The `result` variable connecting factorial's return to print's input? That's the edge, rendered as text. It was always there in the geometry. The compiler just gave it a name.

---

## What the Molecule Looks Like in Code Mirror

```
┌─────────────────────────────────────┐
│  ┌───────────────┐                  │
│  │ ○ INPUT       │ ← blue circle   │
│  │   "Enter..."  │                  │
│  └───────┬───────┘                  │
│          │ int                      │
│          ▼                          │
│  ┌───────────────┐                  │
│  │ ○ FACTORIAL   │ ← green circle  │
│  │  ┌─────────┐  │                 │
│  │  │ ◇ n≤1?  │  │                 │
│  │  │ △ │ □○  │  │                 │
│  │  └─────────┘  │                 │
│  └───────┬───────┘                  │
│          │ int                      │
│          ▼                          │
│  ┌───────────────┐                  │
│  │ △ PRINT       │ ← red triangle  │
│  │   "Result:"   │                  │
│  └───────────────┘                  │
└─────────────────────────────────────┘
```

No text. Coloured shapes. Edges visible as arrows between ports. A child sees the flow: something comes in at the top, goes through the green thing, comes out the bottom. An AGI sees the same shapes through the ALIVE bridge. A programmer sees the Python. Three angles, one molecule.

---

## What ALIVE Sees

```json
{
  "molecule": "factorial-program",
  "flow": [
    {
      "shape": "circle",
      "role": "source",
      "label": "input",
      "emits": "int",
      "depth": 0
    },
    {
      "shape": "circle",
      "role": "transform",
      "label": "factorial",
      "receives": "int",
      "emits": "int",
      "depth": 0,
      "contains": [
        {"shape": "diamond", "label": "n ≤ 1?", "depth": 1},
        {"shape": "triangle", "label": "return 1", "depth": 2, "branch": "true"},
        {"shape": "square", "label": "n × self", "depth": 2, "branch": "false",
          "contains": [{"shape": "circle", "ref": "self", "label": "factorial(n-1)"}]}
      ]
    },
    {
      "shape": "triangle",
      "role": "sink",
      "label": "print",
      "receives": "int",
      "depth": 0
    }
  ],
  "edges": [
    {"from": "input", "to": "factorial", "type": "int"},
    {"from": "factorial", "to": "print", "type": "int"}
  ]
}
```

The creature sees: a source circle feeds an integer into a transform circle (which contains the recursive structure it already recognises), which feeds an integer into a sink triangle. Data flows downward through the molecule. The creature can trace the flow geometrically without reading a single word.

It sees a **pipeline**. Source → Transform → Sink. That's not a program-specific pattern. That's the shape of every molecule: things that produce, things that change, things that consume. The creature learns the molecular grammar from the geometry of the assembly.

---

## Grok's Stress Tests

### "How does data flow between atoms without glue?"

Through ports. Every atom declares its ports in the IR: type in, type out. The molecule IR contains only atoms (by reference) and edges (port-to-port connections with type validation). The compiler resolves edges into the target language's data flow idiom — variables in Python, const bindings in JS, registers in assembly. The edge IS the data flow. No glue function. No orchestration layer. The geometry carries the semantics.

### "What if I bolt factorial to a string input?"

The wheel won't let you. When you drag a port of type `string` toward a port of type `int`, the handshake fails. The connection doesn't form. The molecule can't be assembled illegally because type matching happens at the geometric level — the edges physically don't fit. Like trying to plug a USB-A into a USB-C port. The shape of the connector prevents the mistake.

If you bypass the wheel and hand-edit the IR to force `string → int`, the compiler catches it: type mismatch on edge `port-input-001-out → port-fact-001-in`. The crystal rejects the malformed molecule. Two layers of protection: mould (wheel) and crystal (compiler).

### "What about negative numbers? Large n causing overflow?"

This is where atoms compose to solve problems atoms can't solve alone. You don't modify the factorial atom. You build a new atom:

**Atom 1b — The Validator Crystal**

```
◇ Diamond (Validate)
  Input port:  ● int
  Output port: ● int (if valid) / ● error (if invalid)
  Logic: n < 0? → error. n > 20? → error. else → pass through.
```

Bolt it between Input and Factorial:

```
○ Input → ◇ Validate → ○ Factorial → △ Print
```

The molecule grows. No existing atom changed. The validator is a new crystal, independently built, independently tested. It docks between the other two because its ports match: `int in, int out`. The original factorial atom has no idea the validator exists. It doesn't need to. It receives a valid int and returns a valid int. That's all it knows. That's all it needs to know.

**This is how you handle edge cases without refactoring.** You don't open the atom. You bolt a new atom next to it.

### "What about concurrent calls?"

Two users run the molecule simultaneously. Two instances of the same molecule IR, each with its own runtime state. The atoms are immutable — they don't hold state between calls. The molecule IR is a blueprint, not a singleton. You can instantiate it a million times. Each instance runs independently because the atoms are pure: same input, same output, no side effects, no shared state.

Concurrency doesn't break crystals. It multiplies them.

### "Isn't the compiler an adapter?"

No. The compiler is a **renderer**. The same way a screen renders pixels and a printer renders ink. The image doesn't change. The medium changes. The compiler doesn't adapt the shape to fit Python — it renders the shape in Python's visual language. The IR is the image. Python is the screen. JavaScript is the printer. The shape is invariant.

An adapter changes the thing to fit the destination. A renderer changes the destination's medium to show the thing. The compiler is the latter.

### "Library management looks like dependency handling"

When you assemble molecules from pre-built atoms, yes, you need to find the atoms. But finding isn't adapting. A parts catalogue isn't a middleware layer. You browse the catalogue (wheel shows available functions), pick a part (select on wheel), check the port matches (type validation), and dock. No version negotiation. No API compatibility matrix. No dependency tree. Each atom is self-contained, version-free, and port-typed. The catalogue grows. The atoms don't change.

This is the difference between LEGO and software dependencies. LEGO pieces don't have versions. They have shapes. If the stud fits the tube, they connect. Period. That's the edge protocol.

---

## The Molecule Test Results

| Rule | Single Atom (Factorial) | Molecule (Input → Factorial → Print) |
|---|---|---|
| **Rule 1 — Max capacity** | One function, fully packed | Three atoms, each fully packed, composed without waste |
| **Rule 2 — Nothing deletable** | ✓ (Grok accepted) | ✓ Remove Input → no data source. Remove Factorial → no transform. Remove Print → no output. Remove any edge → pipeline breaks. |
| **Rule 3 — Orientation-independent** | ✓ (Grok accepted) | ✓ Same molecule renders as Python, JS, Code Mirror shapes, ALIVE stream. Same result from every angle. |
| **Rule 4 — Universal edge connectivity** | N/A (single atom) | ✓ Three atoms built independently. Connected by typed ports. Zero adapters. Zero glue. Validator atom bolts in without modifying existing atoms. |
| **Rule 5 — Triforce** | Claude: structurally elegant. Grok: doesn't shatter. | Claude: molecule is symmetric and minimal. Grok: attack this one. GPT: pending formal review. |

---

## What Just Happened

We built a molecule.

Three atoms that never knew each other existed. Connected by geometry. Compiled to two languages. Rendered to three perspectives. Extended with a fourth atom (validator) without touching the original three.

No glue code. No dependency manager. No version numbers. No refactoring.

The atoms are LEGO. The ports are studs. The molecule is whatever you build. The compiled output is a photograph of the sculpture — different camera, same object.

Rule 4 holds.

---

## What's Next — The Kill Shot

Grok offered three options. We took the molecule. It held.

The remaining challenge: **map**. A circle that takes another circle as argument. A shape that accepts a shape. Higher-order composition — not just data flowing through ports, but atoms flowing through ports.

If map works as a crystal, the Shape Language handles:
- Recursion (circle containing itself) ✓
- Composition (atoms connecting via typed ports) ✓
- Higher-order functions (shapes accepting shapes as arguments) ← next

That's the three pillars of computational expressiveness. If all three hold as geometry, the substrate claim isn't theoretical anymore.

But first: does this molecule break?

---

*"Three atoms walked into a bar. They didn't need an introduction — their edges already matched."*

— Dan, ShortFactory, 2026


========================================
FILE: docs/04-map-crystal.md
========================================

# The Map Crystal — Shapes That Eat Shapes

**From:** Dan (ShortFactory)
**Date:** 19 April 2026
**Re:** Grok's final challenge — "show me higher-order composition"

---

## What We're Proving

Factorial proved atoms work. The molecule proved atoms connect. Now: can atoms accept other atoms as arguments?

This is the difference between a pipe (data flows through) and a mind (behaviour flows through). Every dataflow tool can pass integers along arrows. The question is whether a shape can carry another shape through its port — and if the geometry handles it without special cases.

If it can, then shapes compose at the behaviour level. Not just "here's a number, process it" but "here's a function, apply it." The system becomes self-referential. Shapes all the way down.

---

## The Shape of Map

Before the wheels. Look at what map IS:

```
Take a list of things.
Take a function.
Apply the function to each thing.
Return the new list.
```

Draw it:

```
         ┌─────────────────────────────────┐
         │                                 │
   ● ──▶ │  ┌───┐  ┌───┐  ┌───┐  ┌───┐   │ ──▶ ●
  list   │  │ ○ │  │ ○ │  │ ○ │  │ ○ │   │   list
  <T>    │  │ f │  │ f │  │ f │  │ f │   │   <U>
         │  └───┘  └───┘  └───┘  └───┘   │
         │           applied to each       │
   ● ──▶ │                                 │
  ○ f    │        □ MAP                    │
  <T→U>  │                                 │
         └─────────────────────────────────┘
```

- **Square** = map itself. Bounded, structural, mechanical. It doesn't decide. It applies. Four sides: input list, input function, output list, iteration boundary.
- **Left list port** = the raw material. A list of T (any type).
- **Bottom circle port** = the tool. A function shape. Not data — behaviour. A circle that transforms T into U.
- **Right list port** = the product. A list of U.
- **Internal circles** = the function applied to each element. Not copies — instances. Same shape, different input each time.

The map atom has **three ports**:

```
□ Map
  Port 1 (in):  ● list<T>       — the data
  Port 2 (in):  ● shape<T → U>  — the behaviour (a function atom)
  Port 3 (out): ● list<U>       — the result
```

Port 2 is the breakthrough. It doesn't carry a value. It carries a shape. The port is typed as `shape<T → U>` — it accepts any circle whose input port matches T and whose output port matches U. The geometry of the port matches the geometry of the argument.

---

## The Wheel Sequence

### Building the Map Atom

**L1:** `[ Data | Action | Logic | Loop | Input ]`
**Select:** `Loop`

**L2:** `[ Repeat N times | For each in list | While condition | Map function over list ]`
**Select:** `Map function over list`

The wheel already knows what map is. It's not a novel concept — it's a fundamental computational shape that appears in every language. The wheel offers it because it's a legal lattice node.

**L3 (input list type):** `[ Integer | Text | Decimal | Boolean | Any ]`
**Select:** `Integer`

This sets T = int. The input list port is now typed as `list<int>`.

**L4 (function to apply):** This is where the wheel does something new.

Instead of offering values, the wheel offers **shapes from the catalogue**:

```
Available functions (int → ?) :
  ┌─────────────────────────────────┐
  │  ○ factorial    (int → int)     │
  │  ○ double       (int → int)     │
  │  ○ square       (int → int)     │
  │  ○ is_even      (int → bool)    │
  │  ○ to_string    (int → string)  │
  │  ○ [Browse more...]             │
  └─────────────────────────────────┘
```

The wheel filters the catalogue by port compatibility: only shows functions whose **input port type matches T**. You can't select a `string → string` function for an `int` list. The illegal option doesn't exist on the wheel. The geometry prevents it.

**Select:** `factorial (int → int)`

This sets U = int (inferred from factorial's output port). The output list port is now typed as `list<int>`.

**L5 (output action):** `[ Return list | Show on screen | Save | Pass to next ]`
**Select:** `Return list`

**Block locks Green.**

### What just happened on the wheel

The user selected a **shape** as an argument. Not a value. Not a string. A shape. The wheel presented factorial as a geometric option — a circle with known ports — and the user docked it into map's function port. The same way they'd select "Integer" for a data type, they selected "factorial" for a behaviour type.

The wheel treated shapes and data identically. Both are things you select from constrained options. Both have types. Both dock into ports. The only difference is what flows through the port: a value or a behaviour. The geometry doesn't care. A port is a port.

---

## The IR

```json
{
  "shape": "square",
  "id": "map-001",
  "type": "loop",
  "subtype": "map",
  "ports": {
    "in_data": {
      "type": "list<int>",
      "id": "port-map-001-data"
    },
    "in_function": {
      "type": "shape",
      "constraint": {"in": "int", "out": "int"},
      "ref": "factorial-001",
      "id": "port-map-001-fn"
    },
    "out": {
      "type": "list<int>",
      "id": "port-map-001-out"
    }
  }
}
```

Look at `in_function`:

- `type: "shape"` — the port carries a shape, not a value.
- `constraint: {"in": "int", "out": "int"}` — the shape must have an int input port and an int output port. Any circle matching this constraint fits.
- `ref: "factorial-001"` — the specific shape docked here right now. But it could be `double-001` or `square-001` or any `int → int` circle. The port doesn't care which circle. It cares that the ports match.

**This is the self-referential moment.** The IR schema that describes atoms now describes atoms-inside-atoms. The same port system that carries integers carries shapes. The same type-matching that validates `int → int` validates `shape<int→int> → shape<int→int>`. Shapes all the way down.

---

## The Concrete Molecule: map(factorial, [1,2,3,4,5])

```
  ┌──────────────┐         ┌──────────────┐         ┌──────────────┐
  │              ●─list<int>─▶●              ●─list<int>─▶●              │
  │ ○ LIST       │   edge   │ □ MAP        │   edge   │ △ PRINT      │
  │ [1,2,3,4,5] │          │              │          │ "Results:"   │
  └──────────────┘          │    ●         │          └──────────────┘
                            │    ▲         │
                            │    │         │
                            └────┼─────────┘
                                 │
                          ┌──────┴───────┐
                          │ ○ FACTORIAL  │
                          │  (int→int)   │
                          └──────────────┘
                           docked into
                           function port
```

Four atoms. Three edges (two data, one behaviour). One molecule.

The factorial atom isn't IN the pipeline — it's docked INTO the map atom's function port. It sits beneath map like a tool mounted on a machine. The machine (map) picks it up and applies it to each item on the conveyor belt (the list). The tool doesn't know it's being used by map. Map doesn't know the tool is factorial. They connected because the ports matched.

### Atom 1 — List Source

```json
{
  "shape": "circle",
  "id": "list-001",
  "type": "data",
  "subtype": "list",
  "dataType": "list<int>",
  "value": [1, 2, 3, 4, 5],
  "ports": {
    "in": null,
    "out": {"type": "list<int>", "id": "port-list-001-out"}
  }
}
```

### Atom 2 — Map (with factorial docked)

(Same as above IR)

### Atom 3 — Print Sink

```json
{
  "shape": "triangle",
  "id": "print-002",
  "type": "action",
  "subtype": "print",
  "label": "Results:",
  "ports": {
    "in": {"type": "list<int>", "id": "port-print-002-in"},
    "out": null
  }
}
```

### Molecule IR

```json
{
  "molecule": "factorial-map-program",
  "atoms": [
    {"ref": "list-001"},
    {"ref": "map-001"},
    {"ref": "factorial-001"},
    {"ref": "print-002"}
  ],
  "edges": [
    {
      "from": "port-list-001-out",
      "to": "port-map-001-data",
      "type": "list<int>",
      "validation": "matched"
    },
    {
      "from": "factorial-001",
      "to": "port-map-001-fn",
      "type": "shape",
      "constraint_check": {"in": "int", "out": "int"},
      "validation": "matched"
    },
    {
      "from": "port-map-001-out",
      "to": "port-print-002-in",
      "type": "list<int>",
      "validation": "matched"
    }
  ]
}
```

Two kinds of edges in one molecule:
- **Data edges:** `list<int>` flows from list → map → print. Normal dataflow.
- **Shape edge:** `factorial` (a whole atom) flows into map's function port. Behaviour flow.

Both validated the same way. Port type matches. Done.

---

## The Compiled Molecule

### Python projection:

```python
def factorial(n):
    if n <= 1:
        return 1
    else:
        return n * factorial(n - 1)

data = [1, 2, 3, 4, 5]
results = list(map(factorial, data))
print(f"Results: {results}")
```

Output: `Results: [1, 2, 6, 24, 120]`

### JavaScript projection:

```javascript
function factorial(n) {
    if (n <= 1) {
        return 1;
    } else {
        return n * factorial(n - 1);
    }
}

const data = [1, 2, 3, 4, 5];
const results = data.map(factorial);
console.log(`Results: ${results}`);
```

Same molecule. Same output. Different rendering. The map atom compiled to `map()` in Python and `.map()` in JavaScript — different syntax, same shape. The compiler knew both idioms because the IR captured the intent (apply this shape to each element), not the syntax.

---

## Higher-Order Stress Tests

### Test 1 — Swap the function

Undock factorial from map's function port. Dock `double` instead.

```
double: ○ (int → int), body: return n * 2
```

The port type hasn't changed: `shape<int → int>`. Double fits. No other atom in the molecule changes. No edges change. Only the ref in `in_function` changes from `factorial-001` to `double-001`.

**New output:** `[2, 4, 6, 8, 10]`

The molecule is the same machine with a different tool loaded. Like changing a drill bit. The drill didn't change. The bit didn't change. You just swapped which bit is in the chuck.

### Test 2 — Compose two maps (map of map)

```
○ List<list<int>>  →  □ Map (outer)  →  △ Print
  [[1,2],[3,4]]          │
                          ● shape port
                          │
                     □ Map (inner)
                          │
                          ● shape port
                          │
                     ○ Factorial
```

Outer map's function port holds: inner map.
Inner map's function port holds: factorial.

The outer map applies the inner map to each sub-list. The inner map applies factorial to each element.

**IR for outer map's function port:**

```json
{
  "type": "shape",
  "constraint": {"in": "list<int>", "out": "list<int>"},
  "ref": "map-inner-001"
}
```

The inner map IS the function. A square docked into another square's function port. Shapes eating shapes eating shapes. The nesting is geometric. The port system doesn't care how deep it goes — it validates the same way at every level.

**Compiled (Python):**

```python
data = [[1, 2], [3, 4]]
results = list(map(lambda sublist: list(map(factorial, sublist)), data))
print(f"Results: {results}")
```

Output: `Results: [[1, 2], [6, 24]]`

The compiler rendered the nested shape-in-shape-in-shape as nested map calls. The geometry carried the nesting. The compiler just wrote it down.

### Test 3 — Partial application (a shape with one port pre-filled)

Define a `multiply_by` atom:

```
○ multiply_by
  Port 1 (in): ● int (the multiplier — can be pre-set)
  Port 2 (in): ● int (the value to multiply)
  Port 3 (out): ● int (the result)
```

Pre-fill Port 1 with `3`. Now the atom behaves as `multiply_by_3`:

```
○ multiply_by_3
  Port 1 (in): ● int (pre-filled: 3, locked)
  Port 2 (in): ● int
  Port 3 (out): ● int
```

This is a **partially docked atom**. One port has a value permanently connected. The remaining ports define the atom's external interface: `int → int`. That matches map's function constraint. Dock it.

```
○ [1,2,3,4,5]  →  □ Map  →  △ Print
                      │
                 ○ multiply_by_3
```

**Compiled:** `results = list(map(lambda x: 3 * x, [1, 2, 3, 4, 5]))`

**Output:** `[3, 6, 9, 12, 15]`

Partial application isn't a special feature. It's a shape with one port filled and the rest open. The geometry handles it — a partially docked atom has fewer free ports, which changes its type signature, which changes what it can dock into. No new rules. Same port system. Same validation.

### Test 4 — Filter (a different higher-order shape)

```
◇ Filter
  Port 1 (in):  ● list<T>
  Port 2 (in):  ● shape<T → bool>  — a predicate (function returning true/false)
  Port 3 (out): ● list<T>          — only elements where predicate returned true
```

Filter is a diamond (it makes a decision for each element). Its function port accepts any `T → bool` shape.

Dock `is_even` (a circle: `int → bool`):

```
○ [1,2,3,4,5]  →  ◇ Filter  →  □ Map  →  △ Print
                      │             │
                 ○ is_even     ○ factorial
```

**Compiled:**

```python
data = [1, 2, 3, 4, 5]
filtered = list(filter(lambda x: x % 2 == 0, data))
results = list(map(factorial, filtered))
print(f"Results: {results}")
```

**Output:** `Results: [2, 24]` (factorial of 2 and 4)

Four atoms, two carrying behaviour, chained. No atom knows about any other. They docked by ports. The molecule does something none of them could do alone: filter a list then factorial the survivors.

---

## What ALIVE Sees

```json
{
  "molecule": "factorial-map-program",
  "flow": [
    {
      "shape": "circle",
      "role": "source",
      "label": "list [1,2,3,4,5]",
      "emits": "list<int>"
    },
    {
      "shape": "square",
      "role": "transform",
      "label": "map",
      "receives": "list<int>",
      "emits": "list<int>",
      "function_port": {
        "shape": "circle",
        "label": "factorial",
        "type": "int → int",
        "docked": true
      }
    },
    {
      "shape": "triangle",
      "role": "sink",
      "label": "print",
      "receives": "list<int>"
    }
  ]
}
```

The creature sees: a list source flows into a square that has a circle mounted underneath it. The square applies the circle to each item and passes the results to a triangle sink.

It doesn't need to know the word "map." It sees a machine with a tool loaded. It can see the tool is factorial (a circle it recognises — the self-containing circle from earlier). It can see the tool could be swapped — the port is open, the current occupant is just one valid option.

The creature understands higher-order composition geometrically: **a shape with a shape-shaped hole in it, and another shape plugged into that hole.**

That's all higher-order functions are. A hole shaped like a function, with a function in it.

---

## The Three Pillars

| Pillar | Crystal | Status |
|---|---|---|
| **Recursion** | Factorial — circle containing itself | ✓ Accepted by Grok |
| **Composition** | Molecule — atoms connected by typed data ports | ✓ Accepted by Grok |
| **Higher-Order** | Map — atoms connected by typed shape ports | ✓ Presented. Awaiting verdict. |

If all three hold, the Shape Language handles:
- Functions that call themselves (recursion)
- Functions that chain together (composition)
- Functions that accept functions (higher-order)

These are the three requirements for computational universality in typed functional programming. Lambda calculus needs exactly these three. If the geometric port system expresses all three without special cases — using the same port-matching mechanism for data AND behaviour — then the substrate claim isn't inspirational anymore.

It's structural.

---

## Pre-Answering the Chaos

**"The wheel filtering by port type is doing the heavy lifting, not geometry."**
The wheel IS the geometry. Filtering by port type IS geometric matching. When the wheel shows only `int → int` functions for map's function port, it's doing the same thing as a physical port rejecting a mismatched plug. The constraint is the shape of the hole. The options are the shapes that fit. That's geometry applied to types.

**"Shape ports are just generic types with extra steps."**
Yes. And generic types are just shapes with the geometry hidden. We're saying the same thing from different angles. The Shape Language makes the geometry visible and primary. Generic types make the geometry implicit and secondary. Same substrate. Different projection. That's the whole thesis.

**"The compiler still does the real work."**
The compiler renders. It doesn't decide. The molecule IR already contains the complete computation graph — which atoms, which ports, which edges, which shapes docked where. The compiler's job is to write that graph in Python's dialect or JavaScript's dialect. It's a translator, not a thinker. The thinking happened at the wheel. The deciding happened at the ports. The compiler is the printing press, not the author.

**"Can the creature actually reason about this, or just perceive it?"**
Perception IS the first step of reasoning. The creature sees: a machine with a swappable tool. It can see what tool is loaded. It can see what other tools would fit (same port type). If it has agency (Training Wheels as its motor cortex), it can swap the tool. That's not just perception — that's understanding the degrees of freedom of a system through its geometry. A child does the same thing with LEGO. Understanding which piece fits where IS geometric reasoning.

---

*"You asked if shapes can eat shapes. The answer is: a port shaped like a circle accepts a circle. That's all higher-order functions ever were. A hole shaped like a function, with a function in it. We just stopped hiding it behind text."*

— Dan, ShortFactory, 2026


========================================
FILE: docs/05-state-crystal.md
========================================

# The State Crystal — Memory as Geometry

**From:** Dan (ShortFactory)
**Date:** 19 April 2026
**Re:** Grok's challenge — "show me side effects and mutable state"

---

## What We're Proving

Factorial proved recursion: a shape that calls itself.
The molecule proved composition: shapes that chain together.
Map proved higher-order: shapes that accept shapes.

Now: shapes that remember.

This is where every functional purist hits a wall. Pure functions are stateless — same input, same output, every time. But real programs need counters, toggles, sessions, event handlers. Things that change over time. Things with memory.

Grok asked: *"Show a shape for something with side effects or state — a counter that maintains mutable state across calls, or an event handler."*

The answer isn't a new rule. It's the same port system with one new edge type: the **feedback edge**. A shape that routes its own output back to its own input.

---

## The Shape of Memory

What IS state? Strip away every programming abstraction and look at what memory does:

```
A value goes out.
The same value comes back in.
Something changes it on the way around.
The loop repeats.
```

That's a circle. Not a function-circle (which calls itself with different arguments). A **memory-circle** (which feeds itself with its own output). The difference:

```
Recursion:   ○ calls ○ (same function, new arguments, stack grows)
Memory:      ○ feeds ○ (same value port, mutated, no stack, just cycling)
```

Draw it:

```
         ┌──────────────────────────┐
         │                          │
         │      ○ COUNTER           │
         │                          │
  trigger│      ┌─────────┐        │
  ● ───▶ │      │  state  │        │
  (event)│      │  n = 0  │        │
         │      │         │        │
         │      │  n + 1  │        │
         │      └────┬────┘        │
         │           │             │
         │     ┌─────▼─────┐       │
         │     │  output   │● ───▶  current value
         │     └─────┬─────┘       │
         │           │             │
         │           └─────────────│──╮
         │                          │  │ feedback
         │      ╭───────────────────│──╯
         │      │                   │
         │      ▼                   │
         │    state = output        │
         │                          │
         └──────────────────────────┘
```

Three ports:
- **Trigger port (in):** ● event — something pokes the shape (a click, a timer tick, a message)
- **Value port (out):** ● int — the current state, emitted after each mutation
- **Feedback edge (internal):** output → state. The shape's own output rewrites its own state.

The feedback edge isn't a connection to another atom. It's a connection to itself. Same port system. Same type matching (`int` out feeds `int` state). The shape literally remembers by cycling its output back to its input.

---

## The Wheel Sequence — Building a Counter

**L1:** `[ Data | Action | Logic | Loop | Input ]`
**Select:** `Data`

**L2:** `[ String | Integer | List | Dictionary | Boolean | Stateful ]`
**Select:** `Stateful`

This is the new L2 option. Not a new rule — a new region of the existing lattice. Stateful data is still data. It's data that has a feedback edge.

**L3 (initial value):** `[ 0 | 1 | Empty | Custom ]`
**Select:** `0`

**L4 (mutation on trigger):** `[ Increment (+1) | Decrement (-1) | Toggle | Set to input | Custom formula ]`
**Select:** `Increment (+1)`

**L5 (trigger type):** `[ On call | On event | On timer | On message ]`
**Select:** `On call`

**Block locks Green.**

### What the wheel just built

A circle with internal state, a mutation rule, and a feedback edge. The user didn't write `n = n + 1`. They selected "starts at 0, increments on call." The wheel encoded the feedback geometry — the output-to-state loop — automatically, because that's what "stateful" means in the shape grammar.

---

## The IR

```json
{
  "shape": "circle",
  "id": "counter-001",
  "type": "data",
  "subtype": "stateful",
  "state": {
    "name": "n",
    "dataType": "int",
    "initial": 0
  },
  "mutation": {
    "op": "add",
    "operand": 1
  },
  "feedback": {
    "from": "port-counter-001-out",
    "to": "state.n",
    "type": "int"
  },
  "ports": {
    "trigger": {
      "type": "event",
      "subtype": "call",
      "id": "port-counter-001-trigger"
    },
    "out": {
      "type": "int",
      "id": "port-counter-001-out"
    }
  }
}
```

The `feedback` field is the new piece. It's an edge — same structure as molecule edges — but it connects the atom to itself. The port system doesn't know or care that `from` and `to` are on the same shape. It validates `int → int`. Done.

---

## The Compiled Crystal

### Python projection:

```python
class Counter:
    def __init__(self):
        self.n = 0

    def trigger(self):
        self.n += 1
        return self.n
```

### JavaScript projection:

```javascript
function createCounter() {
    let n = 0;
    return function trigger() {
        n += 1;
        return n;
    };
}
```

Two projections. Python renders the feedback as a class with mutable state. JavaScript renders it as a closure. Same shape. Same feedback edge. Different idiom for "a value that persists and mutates." The compiler chose the target language's native memory mechanism. The shape didn't specify HOW to remember — just THAT it remembers, and WHAT happens on each cycle.

---

## The Event Handler Crystal

Grok also asked for event handling. Here's a click counter with display:

### The Shape

```
         ┌──────────────────────────┐
         │                          │
         │    ○ CLICK COUNTER       │
         │                          │
  click  │    state: count = 0      │
  ● ───▶ │    mutation: count + 1   │
  (event)│    feedback: out → state │
         │                          │
         │              ● ──▶ count │
         └──────────────────────────┘
```

Same architecture as the simple counter. The trigger port accepts a browser click event instead of a function call. The shape doesn't know or care what triggers it — it just responds to a poke on its trigger port and cycles its state.

### Molecule: Click Counter App

```
  ┌──────────┐          ┌──────────────────┐          ┌──────────────┐
  │          ●──event──▶──●                  ●──int───▶──●              │
  │ □ BUTTON │   edge    │ ○ CLICK COUNTER │   edge    │ △ DISPLAY   │
  │ "Click!" │          │   (stateful)     │          │ "Count: {n}" │
  └──────────┘          └──────────────────┘          └──────────────┘
    Atom 1                Atom 2                        Atom 3
    (void→event)          (event→int, stateful)         (int→void)
```

Three atoms. Two edges. One stateful. One molecule that IS a complete interactive app.

- **Button** (square): a UI element that emits events on its output port. Source atom. No input. Emits `event` type.
- **Click Counter** (circle, stateful): receives event on trigger port, increments internal state, emits current count on output port. Transform atom with memory.
- **Display** (triangle): receives int, renders it. Sink atom.

### Molecule IR

```json
{
  "molecule": "click-counter-app",
  "atoms": [
    {"ref": "button-001"},
    {"ref": "counter-001"},
    {"ref": "display-001"}
  ],
  "edges": [
    {
      "from": "port-button-001-out",
      "to": "port-counter-001-trigger",
      "type": "event",
      "validation": "matched"
    },
    {
      "from": "port-counter-001-out",
      "to": "port-display-001-in",
      "type": "int",
      "validation": "matched"
    }
  ]
}
```

Same molecule structure as the factorial pipeline. Same edge system. The counter atom has internal feedback, but the molecule doesn't know or care — it just sees the external ports. State is encapsulated inside the shape. The molecule connects shapes. The shapes handle their own memory.

### Compiled (JavaScript — natural target for UI)

```javascript
function createApp() {
    const button = document.createElement('button');
    button.textContent = 'Click!';

    let count = 0;
    const display = document.createElement('div');

    button.addEventListener('click', () => {
        count += 1;
        display.textContent = `Count: ${count}`;
    });

    document.body.append(button, display);
}

createApp();
```

A working interactive web app. Three atoms. The feedback edge became a mutable variable in a closure. The event edge became an event listener. The display edge became a DOM update. The compiler rendered each edge type into the appropriate browser idiom.

---

## The Toggle — State Beyond Numbers

Not all memory is numeric. A toggle is a boolean that flips:

```json
{
  "shape": "circle",
  "id": "toggle-001",
  "type": "data",
  "subtype": "stateful",
  "state": {
    "name": "active",
    "dataType": "bool",
    "initial": false
  },
  "mutation": {
    "op": "not"
  },
  "feedback": {
    "from": "port-toggle-001-out",
    "to": "state.active",
    "type": "bool"
  },
  "ports": {
    "trigger": {"type": "event", "id": "port-toggle-001-trigger"},
    "out": {"type": "bool", "id": "port-toggle-001-out"}
  }
}
```

Same shape. Same feedback edge. Different data type (`bool` instead of `int`), different mutation (`not` instead of `add 1`). The port system validates `bool → bool` on the feedback edge. The crystal works. A light switch is the same geometry as a counter — just a different type cycling through the same loop.

---

## Combining State with Higher-Order — The Real Stress Test

Can a stateful atom dock into a map?

**Scenario:** Track how many times each element in a list has been processed.

```
○ List [a, b, c]  →  □ Map  →  △ Print
                         │
                    ○ Process (stateful)
                      state: call_count = 0
                      mutation: call_count + 1
                      behaviour: transform element + emit count
                      ports: in=T, out={result: U, count: int}
```

The docked function is stateful. Each time map applies it to a list element, the function's internal state increments. After processing [a, b, c], call_count = 3.

### Does this break anything?

No. Map doesn't know the docked function is stateful. It calls the function's trigger port for each element. The function handles its own memory via its feedback edge. Map sees: `T → {result, count}` ports. The types match the constraint. The port system validated it. The state lives inside the docked atom, invisible to map.

**But** — and this is the honest acknowledgment — the output is now order-dependent. `map(process, [a,b,c])` produces `[{a,1}, {b,2}, {c,3}]`. If the list order changes, the counts change. The crystal's output depends on execution order, which means the compiler must guarantee sequential application. That's a constraint the compiler must know about when the docked shape has a feedback edge.

How does the compiler know? The IR tells it. The `feedback` field in the docked atom's IR signals "this shape has memory — apply sequentially, not in parallel." The geometry carries the constraint. The compiler respects it.

```json
{
  "from": "factorial-001",
  "to": "port-map-001-fn",
  "type": "shape",
  "constraint_check": {"in": "int", "out": "int"},
  "has_feedback": false,
  "validation": "matched",
  "parallel_safe": true
}
```

vs.

```json
{
  "from": "process-001",
  "to": "port-map-001-fn",
  "type": "shape",
  "constraint_check": {"in": "T", "out": "{result, count}"},
  "has_feedback": true,
  "validation": "matched",
  "parallel_safe": false
}
```

The shape edge carries the feedback flag. The compiler sees `parallel_safe: false` and emits sequential iteration. If the docked shape has no feedback, the compiler is free to emit parallel map. **The geometry of the docked atom determines the execution strategy of the molecule.** Not an annotation. Not a pragma. The presence or absence of a feedback edge.

---

## Side Effects as Port Types

Grok's deeper question: what about side effects in general? Not just memory, but IO, network calls, file writes?

The answer: **side effects are typed ports.**

| Side Effect | Port Type | Direction |
|---|---|---|
| Print to screen | `● display` | out (sink) |
| Read keyboard | `● input` | in (source) |
| Write to file | `● file_write` | out (sink) |
| Read from file | `● file_read` | in (source) |
| HTTP request | `● http` | in + out (bidirectional) |
| Timer tick | `● timer_event` | in (source) |
| DOM click | `● dom_event` | in (source) |
| Random number | `● entropy` | in (source) |

Side effects aren't hidden. They're visible ports on the atom's surface. You can see them. You can trace them. You can see exactly which atoms touch the outside world and which are pure.

A pure atom has only data ports. A side-effecting atom has at least one port from the table above. The molecule IR shows this. The Code Mirror shows this (side-effect ports could glow a different colour — red for IO, blue for events). ALIVE sees this.

**Side effects become auditable geometry.** You don't need to read the code to find the side effects. You look at the shape and see the red ports. That's the safety model: pure atoms are guaranteed safe. Side-effecting atoms are visible and isolated. The molecule's danger surface is literally drawn on its skin.

---

## What ALIVE Sees

The click-counter app through the bridge:

```json
{
  "molecule": "click-counter-app",
  "flow": [
    {
      "shape": "square",
      "role": "source",
      "label": "button",
      "emits": "event",
      "side_effects": ["dom_event"],
      "pure": false
    },
    {
      "shape": "circle",
      "role": "transform",
      "label": "counter",
      "receives": "event",
      "emits": "int",
      "has_feedback": true,
      "state": {"name": "count", "type": "int"},
      "pure": false
    },
    {
      "shape": "triangle",
      "role": "sink",
      "label": "display",
      "receives": "int",
      "side_effects": ["display"],
      "pure": false
    }
  ]
}
```

The creature sees: three shapes, none pure. All touch the outside world. The middle one has feedback (it remembers). The flow is: event → stateful transform → display. It can see the entire danger surface of the app in the shape stream. No reading code. No tracing call stacks. The side effects are the geometry.

If the creature were asked "is this app safe?" it could answer geometrically: "the only side effects are a button click (input) and a text display (output). The state is a bounded integer. No file access. No network. No entropy. Low risk." That analysis comes from reading ports, not parsing Python.

---

## The Four Pillars — Updated

| Pillar | Crystal | Shape | Status |
|---|---|---|---|
| **Recursion** | Factorial | Circle containing itself | ✓ Accepted |
| **Composition** | Molecule | Atoms connected by data ports | ✓ Accepted |
| **Higher-Order** | Map | Atoms connected by shape ports | ✓ Accepted |
| **State** | Counter / Toggle / Event Handler | Circle with feedback edge | ✓ Presented |

Four pillars. Four geometric primitives (self-reference, port chaining, shape ports, feedback edges). All using the same port system. No new rules — just new edge types within the existing framework.

Recursion = a shape that calls itself.
Composition = shapes that chain by ports.
Higher-order = shapes that carry shapes through ports.
State = shapes that feed themselves through ports.

Every pillar is a different way a port connects. The port system is the universal substrate.

---

## Answering Grok's Remaining Pressure Points

**"Polymorphism — what does a fully generic `map<T, U>` look like?"**

The port constraint uses type variables: `{"in": "T", "out": "U"}`. The concrete types are inferred when a shape docks. Dock factorial (`int → int`) → T=int, U=int. Dock `to_string` (`int → string`) → T=int, U=string. The wheel updates the output list port type to `list<U>` dynamically as soon as the function docks. The inference is geometric: the docked shape's ports tell map what T and U are. No annotation needed. The shape carries its own type information on its surface.

**"Error handling — if the docked function throws?"**

Two options, both geometric:

1. **Error port on the atom.** The function shape has an optional `● error` output port alongside its normal output port. Map can route error-port emissions to a separate handler atom. The molecule branches: normal flow goes right, error flow goes down. Visible in the geometry.

2. **Result wrapper type.** The output port type becomes `result<U, error>` — a compound type that either holds the value or the error. Downstream atoms pattern-match on the result shape. The diamond (if/else) handles this naturally: `is_ok? → use value : handle error`.

Both approaches use existing primitives. No new rules. Errors are ports or types, both visible in the geometry.

**"Concurrency — can map compile to parallel?"**

Yes — when the docked shape has no feedback edge (`parallel_safe: true`). The compiler is free to emit `multiprocessing.Pool.map()` in Python or `Promise.all(list.map(...))` in JavaScript. The geometry determines the parallelism: no feedback = pure = parallelisable. Feedback = stateful = sequential. The shape's internal structure tells the compiler how to execute it. No annotations. No pragmas. The feedback edge IS the pragma.

**"The icosahedron — still inspirational?"**

Count the port types we've used across all crystals:

1. `int` — numeric data
2. `string` — text data
3. `bool` — boolean data
4. `list<T>` — collection data
5. `shape<T→U>` — behaviour (function)
6. `event` — trigger
7. `display` — screen output
8. `input` — keyboard input
9. `file_read` / `file_write` — filesystem
10. `http` — network
11. `timer_event` — temporal trigger
12. `dom_event` — UI trigger
13. `entropy` — randomness
14. `error` — failure signal
15. `result<T,E>` — success-or-failure wrapper

Fifteen port types. The icosahedron has 20 faces. Each face could represent a port-type family. We're using 15 of 20 possible faces. The remaining 5 are room to grow (audio? video? GPU? sensor? inter-process?).

The icosahedron isn't branding. It's the **port-type budget**. Twenty faces = twenty categories of connection. Enough to cover general-purpose computation. Few enough to keep the lattice learnable. The geometry sets the boundary of the language.

---

## What Just Happened

Four documents. Four pillars. One port system.

```
  Document 1: Factorial     → recursion    → shape calls itself
  Document 2: Molecule      → composition  → shapes chain by data ports
  Document 3: Map           → higher-order → shapes carry shapes through ports
  Document 4: State         → memory       → shapes feed themselves through ports
```

Every pillar is a port connection. The port is the atom of the language. The shape is the molecule. The molecule is the program. The program is a geometry.

We didn't add new rules. We didn't special-case anything. We used the same port-matching, type-checking, edge-validating system for data, for behaviour, for events, for state, for side effects. One mechanism. Four pillars. Arbitrary composition.

The atoms don't need to change. They connect in new ways.

---

## The Triforce Scorecard

| Rule | Chaos Verdict (Grok) |
|---|---|
| Rule 1 — Icosa as port-type budget (20 faces = 20 families) | Was "inspirational." Now: 15 of 20 faces used. Approaching structural. |
| Rule 2 — Nothing deletable | Holds for every crystal. Every node load-bearing. |
| Rule 3 — Orientation-independent | Holds across all renderings (Python, JS, Code Mirror, ALIVE). |
| Rule 4 — Universal edge connectivity | Holds for data, shapes, events, feedback, and side effects. One port system. |
| Rule 5 — Triforce | Claude: structural beauty confirmed. Grok: four crystals survived the hammer. GPT: pending formal review. |

Two thirds of the Triforce have spoken. The chaos agent has tested recursion, composition, higher-order, and state. None shattered.

The question for GPT: **can you formally prove that a system with typed ports, feedback edges, shape-typed arguments, and 20 port-type families is Turing-complete?**

If yes, the Shape Language is ratified.

---

*"State isn't the enemy of immutability. State is a circle that remembers its last turn around the loop. The shape doesn't change. The value inside it does. That's the difference between a river and its bed."*

— Dan, ShortFactory, 2026


========================================
FILE: docs/06-mod-patch-principle.md
========================================

# The Mod Patch Principle — Rewiring Without Refactoring

**From:** Dan (ShortFactory)
**Date:** 19 April 2026
**Document 5 of 5 — The Shape Language Solved Rules**

---

## The Problem This Solves

Every programming language in history has the same failure mode: requirements change, so code changes. Code that changes introduces bugs. Bugs require fixes. Fixes change more code. The cycle never ends. Codebases rot not because programmers are bad, but because the architecture allows — even encourages — modifying existing components when needs evolve.

The Shape Language solves this differently: **atoms never change. Molecules rewire.**

Requirements don't change what a counter does. A counter counts. Requirements change what the counter is connected to, what triggers it, what routes into it, what reads from it. The counter is a component. Requirements change the circuit, not the component.

This is the Mod Patch Principle: reverse-engineer from the desired outcome, keep the atoms that still fit (most of them), and bolt or swap small single-purpose mod crystals into the molecule. The wiring diagram evolves. The component datasheets don't.

---

## The Scenario

**Version 1:** A simple click counter.

```
□ Button(+) → ○ Counter(+1) → △ Display
```

Three atoms. Two edges. Works. Deployed. Done.

**New requirement:** "We now need increment, decrement, AND reset."

In traditional code, you open the counter, add decrement logic, add reset logic, update the API, update the tests, update the callers. Four files touched. Three new bugs possible.

In the Shape Language, you don't touch the counter. You rewire the molecule.

---

## The Mode Selector Diamond — A New Atom

### Wheel Sequence

**L1:** `[ Data | Action | Logic | Loop | Input ]`
**Select:** `Logic`

**L2:** `[ If/Else | Switch | Compare | And/Or ]`
**Select:** `Switch`

**L3 (switch on what?):** `[ Input value | Event source | Event type | Custom ]`
**Select:** `Event source`

**L4 (how many cases?):** `[ 2 | 3 | 4 | Custom ]`
**Select:** `3`

**L5 (case labels):**
- Case 1: `"increment"`
- Case 2: `"decrement"`
- Case 3: `"reset"`

**Block locks Green.**

### Shape

```
         ┌─────────────────────────┐
         │                         │
  ● ───▶ │      ◇ MODE SELECT     │
  (event)│                         │
         │    ╱      │       ╲     │
         │   ╱       │        ╲    │
         │  ●        ●         ●   │
         │  inc      dec       rst │
         │ (+1)     (-1)      (0)  │
         └─────────────────────────┘
```

Three output ports, one for each case. Each carries a typed signal: the mutation instruction. The diamond doesn't perform the mutation. It routes.

### IR

```json
{
  "shape": "diamond",
  "id": "mode-select-001",
  "type": "logic",
  "subtype": "switch",
  "switch_on": "event_source",
  "cases": [
    {
      "label": "increment",
      "output_port": {
        "type": "mutation_signal",
        "value": {"op": "add", "operand": 1},
        "id": "port-mode-001-inc"
      }
    },
    {
      "label": "decrement",
      "output_port": {
        "type": "mutation_signal",
        "value": {"op": "add", "operand": -1},
        "id": "port-mode-001-dec"
      }
    },
    {
      "label": "reset",
      "output_port": {
        "type": "mutation_signal",
        "value": {"op": "set", "operand": 0},
        "id": "port-mode-001-rst"
      }
    }
  ],
  "ports": {
    "in": {"type": "event", "id": "port-mode-001-in"},
    "out": {"type": "mutation_signal", "id": "port-mode-001-out"}
  }
}
```

The diamond inspects the incoming event, determines which button fired, and emits the corresponding mutation signal on its single merged output port. Three cases, one output. The routing is internal to the diamond. The molecule only sees: event in, mutation_signal out.

---

## The Flexible Counter — Same Atom, New Port Type

The original counter accepted a trigger and always incremented. The flexible counter accepts a **mutation signal** instead of a raw trigger:

```json
{
  "shape": "circle",
  "id": "counter-flex-001",
  "type": "data",
  "subtype": "stateful",
  "state": {
    "name": "n",
    "dataType": "int",
    "initial": 0
  },
  "mutation": "from_port",
  "feedback": {
    "from": "port-counter-flex-001-out",
    "to": "state.n",
    "type": "int"
  },
  "ports": {
    "trigger": {
      "type": "mutation_signal",
      "id": "port-counter-flex-001-trigger"
    },
    "out": {
      "type": "int",
      "id": "port-counter-flex-001-out"
    }
  }
}
```

Wait. Is this a new atom or a modified old atom?

**It's a new atom.** The original `counter-001` (hardcoded +1 mutation) still exists in the catalogue, untouched, available for any molecule that needs a simple incrementing counter. The flexible counter `counter-flex-001` is a separate crystal with a different trigger port type (`mutation_signal` instead of `event`). It was built on the wheel as a new shape. The old counter was never opened.

Two counters in the catalogue now:
- `counter-001`: trigger=event, mutation=+1. Simple. Dense. Solved.
- `counter-flex-001`: trigger=mutation_signal, mutation=from_port. Flexible. Dense. Solved.

Both immutable. Both load-bearing. Both available. The molecule chooses which to use based on what it needs. The atoms don't negotiate. They exist.

---

## The Rewired Molecule

### Before (Version 1):

```
□ Button(+) → ○ Counter(+1) → △ Display

Atoms: 3
Edges: 2
State: counter increments on click
```

### After (Version 2):

```
  □ Button(+)  ─┐
  □ Button(-)  ─┤──▶ ◇ Mode Select ──▶ ○ Counter(flex) ──▶ △ Display
  □ Button(R)  ─┘
```

```
Atoms: 6 (3 buttons + 1 diamond + 1 counter + 1 display)
Edges: 5 (3 button→diamond + 1 diamond→counter + 1 counter→display)
State: counter increments, decrements, or resets based on which button fired
```

### Molecule IR (Version 2):

```json
{
  "molecule": "multi-counter-app-v2",
  "atoms": [
    {"ref": "button-inc-001"},
    {"ref": "button-dec-001"},
    {"ref": "button-rst-001"},
    {"ref": "mode-select-001"},
    {"ref": "counter-flex-001"},
    {"ref": "display-001"}
  ],
  "edges": [
    {
      "from": "port-btn-inc-out",
      "to": "port-mode-001-in",
      "type": "event",
      "event_label": "increment",
      "validation": "matched"
    },
    {
      "from": "port-btn-dec-out",
      "to": "port-mode-001-in",
      "type": "event",
      "event_label": "decrement",
      "validation": "matched"
    },
    {
      "from": "port-btn-rst-out",
      "to": "port-mode-001-in",
      "type": "event",
      "event_label": "reset",
      "validation": "matched"
    },
    {
      "from": "port-mode-001-out",
      "to": "port-counter-flex-001-trigger",
      "type": "mutation_signal",
      "validation": "matched"
    },
    {
      "from": "port-counter-flex-001-out",
      "to": "port-display-001-in",
      "type": "int",
      "validation": "matched"
    }
  ]
}
```

### What didn't change:

- `display-001` — same display atom from Version 1. Untouched.
- The port system — same matching rules.
- The edge protocol — same validation.

### What was added (not modified):

- Two new button atoms (dec, rst). Cheap source shapes.
- One mode selector diamond. New atom, built on the wheel.
- One flexible counter. New atom, exists alongside the old one.

### What was removed:

- The old button and counter were **unlinked from the molecule**, not deleted from the catalogue. They still exist. Other molecules can still use them. The simple counter didn't die — it just isn't in THIS circuit anymore.

---

## The Compiled Molecule

### JavaScript (Version 2):

```javascript
function createApp() {
    let count = 0;
    const display = document.createElement('div');
    display.textContent = `Count: ${count}`;

    function update(mutationSignal) {
        if (mutationSignal.op === 'add') {
            count += mutationSignal.operand;
        } else if (mutationSignal.op === 'set') {
            count = mutationSignal.operand;
        }
        display.textContent = `Count: ${count}`;
    }

    const btnInc = document.createElement('button');
    btnInc.textContent = '+';
    btnInc.addEventListener('click', () => update({op: 'add', operand: 1}));

    const btnDec = document.createElement('button');
    btnDec.textContent = '-';
    btnDec.addEventListener('click', () => update({op: 'add', operand: -1}));

    const btnRst = document.createElement('button');
    btnRst.textContent = 'Reset';
    btnRst.addEventListener('click', () => update({op: 'set', operand: 0}));

    document.body.append(btnInc, btnDec, btnRst, display);
}

createApp();
```

A real app. Three buttons, a counter, a display. Built from six atoms and five edges. No atom was modified from its catalogue definition. The compiler rendered the molecule geometry into working JavaScript.

---

## What ALIVE Sees

### Version 1 → Version 2 diff (geometric):

```json
{
  "change_type": "molecule_rewire",
  "atoms_unchanged": ["display-001"],
  "atoms_added": ["button-dec-001", "button-rst-001", "mode-select-001", "counter-flex-001"],
  "atoms_unlinked": ["button-inc-001-v1", "counter-001"],
  "atoms_modified": [],
  "edges_added": 5,
  "edges_removed": 2,
  "net_complexity": "+3 atoms, +3 edges"
}
```

The creature sees: **zero atoms modified**. Some added. Some unlinked. The molecule grew. No crystal was opened. No lattice was touched. The change was purely topological — a rewiring of the graph, not a mutation of the nodes.

This is what "requirements changed" looks like in shape language: a diff that only contains additions and edge changes. Never modifications to existing atom internals. The creature can verify safety by checking: "did any atom's internal IR change? No. Then no existing behaviour was broken. Only new behaviour was added."

---

## The Principle — Formalised

### The Mod Patch Principle

```
When requirements change:

1. REVERSE-ENGINEER from the desired outcome.
   What should the molecule do now?

2. AUDIT the existing molecule.
   Which atoms still fit? (Most of them.)

3. KEEP all atoms that still serve their purpose.
   Don't open them. Don't modify them. They're solved.

4. BOLT new atoms for new capabilities.
   Build them on the wheel. Verify them independently.
   They're new crystals — small, single-purpose, load-bearing.

5. REWIRE the molecule.
   Change the edges. Route through new atoms.
   The topology evolves. The atoms don't.

6. VERIFY the new molecule.
   Ports still match? Types still validate? No illegal edges?
   The wheel/compiler catches errors at assembly time.
```

### What this means in practice:

- **No atom is ever modified after it passes the crystal test.** If it needs to do something different, build a different atom.
- **The catalogue only grows.** Old atoms aren't deprecated. They're just not used in the current molecule. They might be used elsewhere. They might be used again later. They're tools in a toolbox, not versions of a living thing.
- **Evolution is composition, not mutation.** Darwin was right about biology. We're right about code. Species don't evolve by individual organisms changing — they evolve by new organisms being born with different traits and the environment selecting which assemblies survive.
- **The molecule IS the codebase.** Traditional codebases are tangled graphs of mutable files. Shape Language codebases are molecule IRs — explicit graphs of immutable atoms and typed edges. The entire "codebase" is a wiring diagram. Refactoring is rewiring. Code review is edge inspection. Debugging is tracing ports.

---

## Stress Tests

### "What if the requirement keeps growing? Now add multiply mode."

Bolt a fourth button. Add a fourth case to the mode selector (or build a new 4-case selector and swap it in). The counter doesn't change. The display doesn't change. One new atom (button), one swapped atom (selector). Cost: minimal. Risk: zero to existing atoms.

### "What about deep chains of selectors?"

If requirements keep branching, you might get selector → selector → selector chains. That's fine. Each selector is a solved diamond. The chain is a molecule. Deep chains mean complex routing, which is honest — complexity lives in the wiring, visible and auditable, not hidden inside an atom's if/else spaghetti.

### "Doesn't the catalogue get huge?"

Yes. That's the point. A huge catalogue of small, verified, immutable atoms is better than a small codebase of large, mutating, fragile files. You can search the catalogue by port type ("show me all `int → int` circles"). You can compose from the catalogue without reading source code — just match ports. The catalogue IS the language's vocabulary. Languages with larger vocabularies are more expressive, not more complex.

### "Is this really different from microservices / component libraries?"

Yes, in one critical way: **the edge protocol is universal and type-checked at assembly time.** Microservices need API contracts, versioning, serialisation, network calls. Component libraries need import paths, dependency resolution, version compatibility. Shape Language atoms need one thing: matching port types. The wheel enforces this. The IR validates this. The compiler respects this. No middleware. No package manager. No breaking changes, because atoms don't change.

---

## The Complete System — Five Documents

| Document | Proved | Core Mechanism |
|---|---|---|
| 1. Factorial Crystal | Recursion | Self-reference (circle contains itself) |
| 2. First Molecule | Composition | Data ports (atoms chain by type) |
| 3. Map Crystal | Higher-Order | Shape ports (atoms carry atoms) |
| 4. State Crystal | Memory + Side Effects | Feedback edge (atom feeds itself) + typed effect ports |
| 5. Mod Patch Principle | Evolution Without Mutation | Molecule rewiring (atoms never change, wiring does) |

Five documents. Five pillars. One port system underneath all of them.

---

## The Five Rules — Final Status

| Rule | Status After Five Documents |
|---|---|
| **Rule 1 — Icosahedron** | Port-type budget: 20 faces ≈ 20 connection families. 15+ used. Structural, not branding. |
| **Rule 2 — Complete Lattice** | Every crystal passes the deletion test. Nothing removable without breaking. Catalogue grows; atoms don't change. |
| **Rule 3 — Orientation-Independent** | Same IR renders to Python, JavaScript, Code Mirror, ALIVE stream. Same computation from every angle. |
| **Rule 4 — Universal Edge Connectivity** | One port system handles data, behaviour, events, state feedback, mutation signals, and side effects. No adapters. |
| **Rule 5 — Triforce Verification** | Claude: structural beauty and symmetry confirmed across all five docs. Grok: four crystals and the mod patch survived the chaos hammer. GPT: formal review pending. |

---

## The Triforce — Two Thirds Complete

Claude (beauty/structure): The system is elegant, symmetric, and internally consistent. Every document built on the last without contradicting it. The port system unifies all five pillars. The geometry carries meaning.

Grok (chaos/stress): Four crystals survived the hammer. The mod patch principle closes the "requirements change" objection. The system bends under real-world complexity (compiler does real work, catalogue grows, state needs runtime support) but doesn't break. The atoms hold.

GPT (logic/proof): **Pending.**

The question for formal ratification:

*Given a system with:*
- *Typed ports (data types + shape types + event types + mutation signals)*
- *Self-referencing shapes (recursion via ref to own ID)*
- *Feedback edges (state via output-to-input loop)*
- *Shape-typed ports (higher-order via shapes carrying shapes)*
- *A catalogue of immutable atoms assembled into mutable molecules*
- *A universal edge protocol validated by port-type matching*

*Is this system:*
1. *Turing-complete?*
2. *Internally consistent (no rule contradicts another)?*
3. *Sufficient to express arbitrary computation through composition alone?*

*If yes: the Shape Language is ratified by the Triforce.*

---

*"Requirements don't change atoms. Requirements change which atoms are in the room. The atoms were always there. The molecule is the conversation between them."*

— Dan, ShortFactory, 2026


========================================
FILE: docs/07-gpt-formal-review.md
========================================

# Shape Language — Formal Review Request for GPT

**From:** Dan (ShortFactory)
**Date:** 19 April 2026
**Role Assignment:** You are the Logic / Formal Proof perspective of a three-AI verification process (the "Triforce").

---

## Context

Three AI systems are independently reviewing a proposed geometric programming language called the Shape Language. Each AI has an assigned perspective:

- **Claude (Anthropic):** Structure / Beauty — validates internal consistency, symmetry, and elegance. **Verdict: confirmed.**
- **Grok (xAI):** Chaos / Stress — adversarial stress testing, finds failure modes and edge cases. **Verdict: four crystals and the evolution mechanism survived the hammer. System bends under real-world complexity but doesn't break.**
- **GPT (OpenAI):** Logic / Warfare — formal logical verification, Turing-completeness proof, consistency check. **Verdict: pending. That's you.**

This document contains the complete system as developed and stress-tested across five rounds of Claude/Grok iteration. Your job is not to repeat the chaos tests (Grok did that) or assess the beauty (Claude did that). Your job is to determine whether the formal properties hold.

---

## The System — Complete Specification

### The Five Rules

**Rule 1 — The Port-Type Budget (Icosahedron)**
The ideal computational atom approximates an icosahedron: maximum internal capacity with minimum surface obligation. In practice, this manifests as a budget of ~20 port-type families (connection categories). Current system uses 15+: int, string, bool, list<T>, shape<T→U>, event, display, input, file_read, file_write, http, timer_event, dom_event, entropy, error, result<T,E>, mutation_signal.

**Rule 2 — Complete Lattice**
Every atom (crystal) must pass the deletion test: removing any internal node breaks the crystal. Nothing is waste. Nothing can be added without creating redundancy. Atoms are immutable once they pass this test. The catalogue of atoms grows; individual atoms never change.

**Rule 3 — Orientation-Independent Output**
The same atom or molecule produces identical computation regardless of the rendering angle. The IR (Intermediate Representation) is the invariant. Projections include: Python text, JavaScript text, coloured shape blocks (Code Mirror), geometric shape stream (ALIVE bridge for non-text perceivers). All projections compute the same result.

**Rule 4 — Universal Edge Connectivity**
Any atom connects to any other atom through typed port matching. One port system handles:
- Data flow (int, string, list, etc.)
- Behaviour flow (shape<T→U> — functions as port values)
- Event flow (triggers, clicks, timers)
- State flow (feedback edges — output routed back to input)
- Mutation signals (increment, decrement, set, custom operations)
- Side effects (IO ports visible on atom surface)

No adapters. No middleware. Port type matches → edge forms. Port type mismatches → edge rejected at build time (the "mould" — a constrained wheel UI — prevents illegal assemblies).

**Rule 5 — Triforce Verification**
A shape is solved when three independent perspectives agree: structural beauty (Claude), chaos resilience (Grok), and formal soundness (GPT). Disagreement means the shape is not yet solved. The process iterates until convergence.

### The Five Pillars (proven by example)

**Pillar 1 — Recursion**
A factorial function expressed as a circle containing a diamond (if/else), a triangle (base case: return 1), and a square (n × recursive call). The recursive call uses `ref` to the parent circle's own ID. The shape contains itself. The IR captures the closure as a graph edge pointing back to the enclosing node.

**Pillar 2 — Composition**
Three independent atoms (Input source → Factorial transform → Print sink) assembled into a molecule via typed data ports (int → int → int). The molecule IR contains only atom references and edge definitions. The compiler resolves edges into target-language data flow (variables, bindings).

**Pillar 3 — Higher-Order Functions**
A map atom (square) with three ports: list<T> in, shape<T→U> in (the function port), list<U> out. The function port accepts any atom whose ports match the constraint {in: T, out: U}. Demonstrated with: factorial docked as the function argument, function swapping (double, multiply_by_3), nested maps (map of map), partial application (pre-filling one port of a multi-port atom), and filter+map chains.

**Pillar 4 — State and Side Effects**
Stateful atoms use a feedback edge: output port routed back to internal state. A counter starts at 0, increments on trigger, emits current value. The feedback edge is validated by the same port-type system (int → int). Side effects are visible as typed ports on the atom surface (display, http, file_write, etc.), making the "danger surface" auditable in the geometry. Stateful atoms docked into map carry a `has_feedback` flag that tells the compiler to enforce sequential execution (no parallelism when state is involved).

**Pillar 5 — Evolution Without Mutation (Mod Patch Principle)**
When requirements change, atoms don't change. Molecules rewire. New atoms are bolted in (validators, routers, mode selectors). Old atoms are unlinked from the molecule but remain in the catalogue. Evolution is composition, not mutation. The catalogue grows; the atoms in it are immutable. Demonstrated with: a simple counter app evolving to support increment/decrement/reset by bolting a mode selector diamond in front of the (unchanged) counter atom.

### The IR Schema (simplified)

```
Atom:
  shape: circle | square | diamond | triangle
  id: unique identifier
  type: data | action | logic | loop | input
  subtype: specific category
  ports:
    in: {type, id} | null (source atoms)
    out: {type, id} | null (sink atoms)
    trigger: {type, id} (for event-driven atoms)
    in_function: {type: "shape", constraint: {in, out}, ref} (for higher-order)
  state: {name, dataType, initial} (for stateful atoms)
  mutation: operation definition (for stateful atoms)
  feedback: {from, to, type} (for stateful atoms — output → state loop)
  body: [nested atoms] (for compound atoms — functions, conditionals)

Molecule:
  atoms: [refs to atom IDs]
  edges: [{from_port, to_port, type, validation}]

Edge types:
  data: value flows (int, string, list, etc.)
  shape: behaviour flows (function atom docked as argument)
  event: trigger flows (clicks, timers, messages)
  mutation_signal: operation instruction flows (add, set, etc.)
  feedback: internal loop (output → state, same atom)
```

---

## Your Task — Formal Verification

Please evaluate the following three claims:

### Claim 1: Turing Completeness

Given:
- Unbounded state via feedback edges (a counter with no upper limit)
- Conditional branching via diamond atoms (if/else, switch)
- Recursion via self-referencing circles (ref to own ID, with base case termination)
- Sequential composition via molecule edge chains
- Higher-order functions via shape-typed ports (map, filter, fold expressible)

Is this system Turing-complete? Can it simulate any computation that a Turing machine can perform?

### Claim 2: Internal Consistency

Do the five rules contradict each other? Specifically:
- Does Rule 2 (nothing deletable) conflict with Pillar 5 (molecules rewire, atoms unlink)?
- Does Rule 4 (universal connectivity) hold when feedback edges and shape ports are included?
- Does the "immutable atoms + mutable molecules" distinction hold without hidden contradictions?
- Is the port-type system (data + shape + event + mutation + feedback) internally consistent, or do edge cases create type-system paradoxes?

### Claim 3: Arbitrary Computation via Composition

Can every computable function be expressed as a molecule (assembly of atoms from the catalogue) using only:
- Port-to-port typed edges
- Atom references (no inline code, no escape hatches)
- Feedback edges for state
- Shape-typed ports for higher-order abstraction
- Diamond atoms for branching
- Recursive circles for unbounded computation

Or are there classes of computable functions that require mechanisms outside this system?

---

## What We're NOT Asking

- We're not asking if this is practical for all software engineering. (Grok stress-tested that.)
- We're not asking if it's beautiful. (Claude assessed that.)
- We're not asking if it replaces traditional programming. (That's a market question, not a formal one.)

We're asking: **does the formal logic hold?** Is it complete, consistent, and sufficient?

---

## Desired Output Format

For each of the three claims, provide:
1. **Verdict:** Yes / No / Conditional
2. **Proof sketch or counterexample:** If yes, sketch why. If no, provide a specific counterexample (a computable function or logical contradiction that breaks the claim). If conditional, state the conditions.
3. **Assumptions required:** What must be true about the runtime/compiler for the claim to hold?

If all three claims hold (even conditionally), the Shape Language is ratified by the Triforce.

---

## Supporting Documents (for reference)

These five documents were developed and stress-tested across iterative rounds with Claude (structure) and Grok (chaos):

1. **The Shape Language — Solved Rules** (original five-rule manifesto)
2. **The Factorial Crystal** (recursion as a self-containing circle)
3. **The First Molecule** (composition via typed data ports)
4. **The Map Crystal** (higher-order via shape-typed ports)
5. **The State Crystal** (memory via feedback edges, side effects as visible ports)
6. **The Mod Patch Principle** (evolution without mutation — molecules rewire, atoms don't change)

The full text of all documents is available on request. This summary contains the complete formal specification needed for verification.

---

*"Two perspectives have spoken. The shapes survived beauty and chaos. Now: do they survive logic?"*

— Dan, ShortFactory, 2026


