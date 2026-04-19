/**
 * Factorial Crystal — Assembly Test
 *
 * Builds the factorial program molecule from the Shape Language spec
 * (docs/02-factorial-crystal.md + docs/03-molecule-crystal.md) and
 * asserts that it assembles correctly.
 *
 * Molecule:
 *   ○ input-001  (void → int)
 *       │  int
 *   ○ factorial-001  (int → int)
 *       │  int
 *   △ print-001  (int → void)
 *
 * All edges use the updated EdgeEndpoint shape: { atomId, portId }.
 */

import { Atom, Edge, Molecule } from '../core/types';
import { assembleMolecule } from '../core/assembler';
import { canConnect, dockShape } from '../core/portMatcher';

// ---------------------------------------------------------------------------
// Atom definitions
// ---------------------------------------------------------------------------

/** Atom 1 — keyboard input source; emits int. */
const inputAtom: Atom = {
  id: 'input-001',
  shape: 'circle',
  type: 'input',
  subtype: 'keyboard',
  ports: {
    in: null,
    out: {
      id: 'port-input-001-out',
      type: 'int',
      direction: 'out',
    },
  },
};

/**
 * Atom 2 — the factorial function.
 * Receives int (parameter n), returns int.
 * The body (recursive diamond/triangle/square structure) is opaque to the
 * assembler — it lives inside the atom's `body` field.
 */
const factorialAtom: Atom = {
  id: 'factorial-001',
  shape: 'circle',
  type: 'function',
  ports: {
    in: {
      id: 'port-fact-001-in',
      type: 'int',
      direction: 'in',
    },
    out: {
      id: 'port-fact-001-out',
      type: 'int',
      direction: 'out',
    },
  },
  body: [
    {
      shape: 'diamond',
      id: 'gate-001',
      type: 'logic',
      subtype: 'if_else',
      condition: { left: 'n', op: '<=', right: 1 },
      true_body: [
        { shape: 'triangle', id: 'base-001', type: 'action', subtype: 'return', value: 1 },
      ],
      false_body: [
        {
          shape: 'square',
          id: 'op-001',
          type: 'action',
          subtype: 'return',
          value: {
            op: 'multiply',
            left: 'n',
            right: { shape: 'circle', ref: 'factorial-001', args: [{ op: 'subtract', left: 'n', right: 1 }] },
          },
        },
      ],
    },
  ],
};

/** Atom 3 — print sink; receives int, no output. */
const printAtom: Atom = {
  id: 'print-001',
  shape: 'triangle',
  type: 'action',
  subtype: 'print',
  ports: {
    in: {
      id: 'port-print-001-in',
      type: 'int',
      direction: 'in',
    },
    out: null,
  },
};

// ---------------------------------------------------------------------------
// Edge definitions  (using { atomId, portId } tuples)
// ---------------------------------------------------------------------------

const edges: Edge[] = [
  {
    from: { atomId: 'input-001', portId: 'out' },
    to: { atomId: 'factorial-001', portId: 'in' },
    type: 'data',
  },
  {
    from: { atomId: 'factorial-001', portId: 'out' },
    to: { atomId: 'print-001', portId: 'in' },
    type: 'data',
  },
];

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('Factorial Crystal — assembleMolecule', () => {
  it('assembles the factorial molecule without errors', () => {
    const result = assembleMolecule(
      [inputAtom, factorialAtom, printAtom],
      edges,
    );
    expect(result).not.toBeInstanceOf(Error);
  });

  it('returns a Molecule with the correct atoms and edges', () => {
    const result = assembleMolecule(
      [inputAtom, factorialAtom, printAtom],
      edges,
    ) as Molecule;

    expect(result.atoms).toHaveLength(3);
    expect(result.edges).toHaveLength(2);

    const atomIds = result.atoms.map((a) => a.id);
    expect(atomIds).toContain('input-001');
    expect(atomIds).toContain('factorial-001');
    expect(atomIds).toContain('print-001');
  });

  it('marks all edges as validation: "matched"', () => {
    const result = assembleMolecule(
      [inputAtom, factorialAtom, printAtom],
      edges,
    ) as Molecule;

    for (const edge of result.edges) {
      expect(edge.validation).toBe('matched');
    }
  });

  it('edges use { atomId, portId } endpoint tuples', () => {
    const result = assembleMolecule(
      [inputAtom, factorialAtom, printAtom],
      edges,
    ) as Molecule;

    const [first, second] = result.edges;

    expect(first.from).toEqual({ atomId: 'input-001', portId: 'out' });
    expect(first.to).toEqual({ atomId: 'factorial-001', portId: 'in' });
    expect(second.from).toEqual({ atomId: 'factorial-001', portId: 'out' });
    expect(second.to).toEqual({ atomId: 'print-001', portId: 'in' });
  });

  it('rejects a molecule with mismatched port types', () => {
    const stringInputAtom: Atom = {
      ...inputAtom,
      id: 'string-input-001',
      ports: {
        in: null,
        out: {
          id: 'port-string-input-001-out',
          type: 'string',
          direction: 'out',
        },
      },
    };

    const badEdges: Edge[] = [
      {
        from: { atomId: 'string-input-001', portId: 'out' },
        to: { atomId: 'factorial-001', portId: 'in' },
        type: 'data',
      },
    ];

    const result = assembleMolecule([stringInputAtom, factorialAtom], badEdges);
    expect(result).toBeInstanceOf(Error);
  });

  it('rejects an edge targeting a null port', () => {
    const badEdges: Edge[] = [
      {
        from: { atomId: 'factorial-001', portId: 'out' },
        to: { atomId: 'input-001', portId: 'in' }, // input-001.in is null
        type: 'data',
      },
    ];

    const result = assembleMolecule([inputAtom, factorialAtom], badEdges);
    expect(result).toBeInstanceOf(Error);
  });
});

// ---------------------------------------------------------------------------
// canConnect — unit tests
// ---------------------------------------------------------------------------

describe('canConnect', () => {
  it('connects ports with identical data types', () => {
    expect(
      canConnect(
        { id: 'a', type: 'int', direction: 'out' },
        { id: 'b', type: 'int', direction: 'in' },
      ),
    ).toBe(true);
  });

  it('rejects ports with mismatched data types', () => {
    expect(
      canConnect(
        { id: 'a', type: 'int', direction: 'out' },
        { id: 'b', type: 'string', direction: 'in' },
      ),
    ).toBe(false);
  });

  it('connects event-family ports (event ↔ dom_event)', () => {
    expect(
      canConnect(
        { id: 'a', type: 'event', direction: 'out' },
        { id: 'b', type: 'dom_event', direction: 'in' },
      ),
    ).toBe(true);
  });

  it('connects event-family ports (timer_event ↔ event)', () => {
    expect(
      canConnect(
        { id: 'a', type: 'timer_event', direction: 'out' },
        { id: 'b', type: 'event', direction: 'in' },
      ),
    ).toBe(true);
  });

  it('connects mutation_signal → trigger', () => {
    expect(
      canConnect(
        { id: 'a', type: 'mutation_signal', direction: 'out' },
        { id: 'b', type: 'trigger', direction: 'in' },
      ),
    ).toBe(true);
  });

  it('connects trigger → mutation_signal (reverse direction accepted by canConnect)', () => {
    expect(
      canConnect(
        { id: 'a', type: 'trigger', direction: 'out' },
        { id: 'b', type: 'mutation_signal', direction: 'in' },
      ),
    ).toBe(true);
  });

  it('rejects event ↔ non-event', () => {
    expect(
      canConnect(
        { id: 'a', type: 'event', direction: 'out' },
        { id: 'b', type: 'int', direction: 'in' },
      ),
    ).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// dockShape — unit tests
// ---------------------------------------------------------------------------

describe('dockShape — higher-order shape ports', () => {
  /** Map atom with a generic shape port: constraint { in: "T", out: "U" }. */
  const mapAtom: Atom = {
    id: 'map-001',
    shape: 'square',
    type: 'loop',
    subtype: 'map',
    ports: {
      in_data: {
        id: 'port-map-001-data',
        type: 'list<T>',
        direction: 'in',
      },
      in_function: {
        id: 'port-map-001-fn',
        type: 'shape',
        direction: 'in',
        constraint: { in: 'T', out: 'U' },
      },
      out: {
        id: 'port-map-001-out',
        type: 'list<U>',
        direction: 'out',
      },
    },
  };

  it('docks factorial into the map generic shape port and resolves T to int, U to int', () => {
    const clonedMap = JSON.parse(JSON.stringify(mapAtom)) as Atom;

    const success = dockShape(clonedMap, 'in_function', factorialAtom);

    expect(success).toBe(true);

    // shape port ref should point to factorial
    expect((clonedMap.ports['in_function'] as NonNullable<typeof clonedMap.ports[string]>).ref).toBe('factorial-001');

    // Generic T resolved to int on the data input port
    expect((clonedMap.ports['in_data'] as NonNullable<typeof clonedMap.ports[string]>).type).toBe('list<int>');

    // Generic U resolved to int on the output port
    expect((clonedMap.ports['out'] as NonNullable<typeof clonedMap.ports[string]>).type).toBe('list<int>');
  });

  it('rejects docking when the docked atom port types do not satisfy a concrete constraint', () => {
    const strictMapAtom: Atom = {
      ...JSON.parse(JSON.stringify(mapAtom)) as Atom,
      ports: {
        ...JSON.parse(JSON.stringify(mapAtom.ports)),
        in_function: {
          id: 'port-map-001-fn',
          type: 'shape',
          direction: 'in',
          // Expects string→string, but factorial is int→int
          constraint: { in: 'string', out: 'string' },
        },
      },
    };

    const success = dockShape(strictMapAtom, 'in_function', factorialAtom);
    expect(success).toBe(false);
  });

  it('rejects docking onto a non-shape port', () => {
    const clonedMap = JSON.parse(JSON.stringify(mapAtom)) as Atom;
    const success = dockShape(clonedMap, 'in_data', factorialAtom);
    expect(success).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Feedback edge — validation test
// ---------------------------------------------------------------------------

describe('assembleMolecule — feedback edge', () => {
  const counterAtom: Atom = {
    id: 'counter-001',
    shape: 'circle',
    type: 'data',
    subtype: 'stateful',
    feedback: true,
    ports: {
      trigger: {
        id: 'port-counter-001-trigger',
        type: 'event',
        direction: 'trigger',
      },
      out: {
        id: 'port-counter-001-out',
        type: 'int',
        direction: 'out',
      },
      state_in: {
        id: 'port-counter-001-state-in',
        type: 'int',
        direction: 'in',
      },
    },
  };

  it('accepts a valid intra-atom feedback edge', () => {
    const feedbackEdge: Edge = {
      from: { atomId: 'counter-001', portId: 'out' },
      to: { atomId: 'counter-001', portId: 'state_in' },
      type: 'feedback',
    };

    const result = assembleMolecule([counterAtom], [feedbackEdge]);
    expect(result).not.toBeInstanceOf(Error);
  });

  it('rejects a feedback edge that crosses atom boundaries', () => {
    const otherAtom: Atom = {
      id: 'other-001',
      shape: 'triangle',
      type: 'action',
      ports: {
        in: { id: 'port-other-001-in', type: 'int', direction: 'in' },
      },
    };

    const crossAtomFeedback: Edge = {
      from: { atomId: 'counter-001', portId: 'out' },
      to: { atomId: 'other-001', portId: 'in' },
      type: 'feedback',
    };

    const result = assembleMolecule([counterAtom, otherAtom], [crossAtomFeedback]);
    expect(result).toBeInstanceOf(Error);
  });
});

// ---------------------------------------------------------------------------
// Shape edge — assembly test (map + factorial)
// ---------------------------------------------------------------------------

describe('assembleMolecule — shape (docking) edge', () => {
  const mapAtom: Atom = {
    id: 'map-001',
    shape: 'square',
    type: 'loop',
    subtype: 'map',
    ports: {
      in_data: {
        id: 'port-map-001-data',
        type: 'list<T>',
        direction: 'in',
      },
      in_function: {
        id: 'port-map-001-fn',
        type: 'shape',
        direction: 'in',
        constraint: { in: 'T', out: 'U' },
      },
      out: {
        id: 'port-map-001-out',
        type: 'list<U>',
        direction: 'out',
      },
    },
  };

  const listSourceAtom: Atom = {
    id: 'list-001',
    shape: 'circle',
    type: 'data',
    subtype: 'list',
    ports: {
      in: null,
      out: {
        id: 'port-list-001-out',
        type: 'list<int>',
        direction: 'out',
      },
    },
  };

  it('assembles map(factorial, [1..5]) molecule with a shape edge', () => {
    const mapEdges: Edge[] = [
      // Shape edge: dock factorial into map's in_function port
      {
        from: { atomId: 'factorial-001', portId: 'self' },
        to: { atomId: 'map-001', portId: 'in_function' },
        type: 'shape',
      },
      // Data edge: list → map.in_data (after generics are resolved to list<int>)
      {
        from: { atomId: 'list-001', portId: 'out' },
        to: { atomId: 'map-001', portId: 'in_data' },
        type: 'data',
      },
    ];

    const result = assembleMolecule(
      [listSourceAtom, mapAtom, factorialAtom],
      mapEdges,
    );

    expect(result).not.toBeInstanceOf(Error);

    const mol = result as Molecule;
    expect(mol.atoms).toHaveLength(3);

    // After docking, map's in_data port should have resolved type list<int>
    const assembledMap = mol.atoms.find((a) => a.id === 'map-001')!;
    expect(
      (assembledMap.ports['in_data'] as NonNullable<typeof assembledMap.ports[string]>).type,
    ).toBe('list<int>');
    expect(
      (assembledMap.ports['out'] as NonNullable<typeof assembledMap.ports[string]>).type,
    ).toBe('list<int>');
  });
});
