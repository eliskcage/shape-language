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
