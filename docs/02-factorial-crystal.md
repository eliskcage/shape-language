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
