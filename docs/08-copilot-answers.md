# Shape Language — Spec Answers for Copilot Phase 1–2

## 1. Complete set of primitive types (and whether coercions exist)

NO coercions. Strict matching only. No implicit conversions.

### Data types:
- `int` — integer
- `string` — text
- `bool` — boolean
- `float` — decimal
- `list<T>` — generic list (T is any type)
- `result<T,E>` — success-or-failure wrapper

### Behaviour types:
- `shape<T,U>` — a function/atom reference. T = input type, U = output type. Example: `shape<int,int>` = a function that takes int and returns int.

### Event types:
- `event` — generic trigger
- `dom_event` — browser click/UI trigger
- `timer_event` — temporal trigger

### Effect types (side effects — visible on atom surface):
- `display` — screen output
- `input` — keyboard/user input
- `file_read` — filesystem read
- `file_write` — filesystem write
- `http` — network request/response
- `entropy` — random number source

### Signal types:
- `mutation_signal` — carries `{op: string, operand: any}` for stateful atoms
- `error` — failure signal

## 2. Port direction and how it affects validation

YES, ports have direction. Three kinds:

```typescript
type PortDirection = "in" | "out" | "trigger";
```

- `in` — receives data/events. Can be `null` on source atoms (they produce, don't consume).
- `out` — emits data/results. Can be `null` on sink atoms (they consume, don't produce).
- `trigger` — receives events that activate stateful atoms. Subtype of `in` but semantically distinct (it pokes the atom rather than feeding it data).

### Validation rules:
- Edges ONLY connect `out` → `in` or `out` → `trigger`. Never `in` → `in` or `out` → `out`.
- The types on both ends must match exactly (no coercions).
- `trigger` ports accept `event`, `dom_event`, `timer_event`, or `mutation_signal`.

## 3. Exact representation of shape<T,U> and constraint syntax

A shape port carries a reference to another atom (a function). The port definition:

```typescript
interface ShapePort {
  type: "shape";
  constraint: {
    in: PrimitiveType;   // what the carried function accepts
    out: PrimitiveType;  // what the carried function returns
  };
  ref: string | null;    // ID of the currently docked atom, null if empty
  id: string;            // port ID
  direction: "in";       // shape ports are always input ports (you dock a function INTO something)
}
```

### Matching rule for shape ports:
When docking atom B into atom A's shape port:
- A's shape port has `constraint: {in: T, out: U}`
- B must have an `in` port of type `T` and an `out` port of type `U`
- If both match → dock succeeds, `ref` is set to B's ID
- If either mismatches → dock rejected

### Polymorphism:
Type variables (`T`, `U`) exist at the shape port level. They are resolved (inferred) when a concrete atom docks:
- Map has `constraint: {in: "T", out: "U"}` (generic)
- Factorial has ports `in: int, out: int`
- Docking factorial into map resolves `T=int, U=int`
- The map atom's data ports update: `in_data` becomes `list<int>`, `out` becomes `list<int>`

For Phase 1, you can represent unresolved generics as string `"T"` / `"U"` and resolve them at dock time.

## 4. Whether Edge.type influences allowed connections

YES. Five edge categories:

```typescript
type EdgeCategory = "data" | "shape" | "event" | "feedback" | "mutation";
```

### Rules per category:

**data** — value flows between atoms. `out` port → `in` port. Types must match exactly.

**shape** — behaviour flows. A whole atom docked into another atom's shape port. Validated by constraint matching (see above).

**event** — trigger flows. `out` (event-emitting) → `trigger` port. Event subtypes (`event`, `dom_event`, `timer_event`) are interchangeable within the event family.

**feedback** — internal loop. An atom's `out` port connected back to its own `state`. ONLY valid within a single atom (from/to must reference the same atom ID). Types must match.

**mutation** — signal flows. Carries `mutation_signal` type. `out` → `trigger` where the trigger port accepts `mutation_signal`.

### Additional edge metadata:

```typescript
interface Edge {
  from: string;          // port ID of the source
  to: string;            // port ID of the destination
  type: EdgeCategory;
  dataType: string;      // the actual type flowing (e.g., "int", "event", "shape")
  validation: "matched" | "rejected";
  has_feedback: boolean; // true if the source atom has internal feedback
  parallel_safe: boolean; // true if the source atom has NO feedback (pure)
}
```

`has_feedback` and `parallel_safe` are derived from the source atom's properties, not set manually. If the atom being passed through an edge has a `feedback` field → `has_feedback = true`, `parallel_safe = false`. Otherwise → `has_feedback = false`, `parallel_safe = true`.

## 5. Special cases

### Polymorphism / Generics:
- Only at the shape port level (see #3 above).
- Data ports are monomorphic (a specific concrete type).
- Generic resolution happens at dock time, not at atom definition time.

### Port multiplicity:
- Most atoms have 1 in + 1 out.
- Diamonds have 1 in + N out (one per branch: `true_body`, `false_body`, or N switch cases).
- Map has 2 in (data + function) + 1 out.
- Atoms with side effects may have additional typed ports (e.g., `display` out, `http` in+out).
- Fan-in is allowed: multiple `out` ports can connect to one `in` port (e.g., 3 buttons → 1 diamond's input). The receiving atom handles multiplexed input.

### Feedback:
- Only valid within a single atom.
- Creates mutable state at runtime.
- The atom's IR contains a `state` field (name, dataType, initial value) and a `mutation` field (the operation applied on each trigger).
- Atoms with feedback are NOT parallel-safe.

### Self-reference (recursion):
- An atom's `body` can contain a nested atom with `ref` pointing to the parent atom's ID.
- This is how recursion works: the inner call references the outer function.
- The `ref` must point to an ancestor in the body tree, never to an unrelated atom.

### Null ports:
- Source atoms (Input, Button): `in` port is `null`.
- Sink atoms (Print, Display): `out` port is `null`.
- A null port cannot receive edges.

---

## Summary for implementation

```
Types:        strict, no coercions, 15+ primitive types across 6 families
Ports:        directional (in/out/trigger), typed, nullable for sources/sinks
Shape ports:  carry atom references, validated by constraint {in: T, out: U}
Edges:        5 categories (data/shape/event/feedback/mutation), each with specific rules
Generics:     only on shape ports, resolved at dock time
Feedback:     internal only, creates state, marks atom as non-parallel-safe
Multiplicity: fan-in allowed, port count varies by atom shape
```

Build Phase 1 types and Phase 2 port matcher from this. These are the exact rules.
