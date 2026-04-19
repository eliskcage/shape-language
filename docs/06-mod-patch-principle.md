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
