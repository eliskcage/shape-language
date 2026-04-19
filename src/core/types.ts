/**
 * Shape Language — Core IR Types
 *
 * Phase 1: IR Schema
 * Defines the canonical Intermediate Representation for atoms, molecules,
 * ports, and edges.
 */

// ---------------------------------------------------------------------------
// Shape primitives
// ---------------------------------------------------------------------------

/** The four geometric shapes that form the visual vocabulary. */
export type Shape = 'circle' | 'square' | 'diamond' | 'triangle';

// ---------------------------------------------------------------------------
// Port types
// ---------------------------------------------------------------------------

/**
 * All legal port-type strings.
 *
 * Data family  : int | string | bool | list<T> | result<T,E>
 * Behaviour    : shape  (carries a function atom through the port)
 * Event family : event | dom_event | timer_event  (interchangeable)
 * State        : feedback  (output → own input, same atom only)
 * Effects      : display | input | file_read | file_write | http | entropy
 * Signals      : mutation_signal | trigger | error
 */
export type PortType =
  | 'int'
  | 'string'
  | 'bool'
  | 'shape'
  | 'event'
  | 'dom_event'
  | 'timer_event'
  | 'feedback'
  | 'display'
  | 'input'
  | 'file_read'
  | 'file_write'
  | 'http'
  | 'entropy'
  | 'mutation_signal'
  | 'trigger'
  | 'error'
  | string; // allows parametric types like 'list<int>', 'result<int,string>'

// ---------------------------------------------------------------------------
// Shape-port constraint
// ---------------------------------------------------------------------------

/**
 * Constraint on a shape port: the docked atom must have an "in" port whose
 * type matches `in` and an "out" port whose type matches `out`.
 *
 * When `in` is `"T"` or `out` is `"U"` the constraint is generic and will be
 * resolved when a concrete atom is docked.
 */
export interface ShapeConstraint {
  in: string;
  out: string;
}

// ---------------------------------------------------------------------------
// Port
// ---------------------------------------------------------------------------

/**
 * A single port on an atom's surface.
 *
 * - `id`         — stable unique identifier for this port instance
 * - `type`       — the PortType carried by this port
 * - `direction`  — which way data flows through this port
 * - `constraint` — present only on `type: "shape"` ports
 * - `ref`        — set by dockShape; the id of the atom currently docked here
 */
export interface Port {
  id: string;
  type: PortType;
  direction: 'in' | 'out' | 'trigger';
  constraint?: ShapeConstraint;
  ref?: string;
}

// ---------------------------------------------------------------------------
// Atom
// ---------------------------------------------------------------------------

/**
 * An atomic, immutable unit of computation.
 *
 * - `shape`    — the geometric primitive
 * - `id`       — stable globally unique identifier
 * - `type`     — semantic category (e.g. "function", "input", "logic")
 * - `subtype`  — refinement within the category (e.g. "keyboard", "if_else")
 * - `ports`    — named port map; a `null` entry means the port is absent/disabled
 * - `state`    — initial state value for stateful atoms
 * - `mutation` — mutation descriptor for state atoms
 * - `feedback` — true when the atom contains a feedback (self-referential) edge
 * - `body`     — nested atom/operation tree (opaque to the assembler)
 */
export interface Atom {
  id: string;
  shape: Shape;
  type: string;
  subtype?: string;
  ports: Record<string, Port | null>;
  state?: unknown;
  mutation?: unknown;
  feedback?: boolean;
  body?: unknown[];
}

// ---------------------------------------------------------------------------
// Edge
// ---------------------------------------------------------------------------

/**
 * An edge endpoint: identifies a specific port on a specific atom.
 *
 * `portId` is the key in `Atom.ports` (e.g. `"in"`, `"out"`, `"in_data"`).
 * For shape edges the `from` endpoint denotes the whole atom being docked;
 * `from.portId` is conventionally `"self"` and is ignored during docking.
 */
export interface EdgeEndpoint {
  atomId: string;
  portId: string;
}

/** The five legal edge categories. */
export type EdgeType = 'data' | 'event' | 'mutation' | 'shape' | 'feedback';

/**
 * A directed connection between two atom ports.
 *
 * - `from` / `to`     — `{ atomId, portId }` tuples (not bare port IDs)
 * - `type`            — edge category used during assembly validation
 * - `validation`      — optional status string set by the assembler
 * - `has_feedback`    — true if this edge participates in a feedback loop
 * - `parallel_safe`   — true if the edge can be traversed concurrently
 */
export interface Edge {
  from: EdgeEndpoint;
  to: EdgeEndpoint;
  type: EdgeType;
  validation?: string;
  has_feedback?: boolean;
  parallel_safe?: boolean;
}

// ---------------------------------------------------------------------------
// Molecule
// ---------------------------------------------------------------------------

/**
 * An assembled collection of atoms connected by validated edges.
 *
 * Produced by `assembleMolecule`; generics are resolved at assembly time.
 */
export interface Molecule {
  id: string;
  atoms: Atom[];
  edges: Edge[];
}
