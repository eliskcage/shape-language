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
