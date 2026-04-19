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
