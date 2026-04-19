/**
 * Shape Language — Port Matching & Edge Validation
 *
 * Phase 2 / 3:
 *   canConnect  — type-level port compatibility check
 *   dockShape   — dock a concrete atom into a shape port, resolving generics
 *   validateEdge — full edge validation using canConnect / dockShape
 */

import { Atom, Edge, Port } from './types';

// ---------------------------------------------------------------------------
// Event-family type set
// ---------------------------------------------------------------------------

/** event / dom_event / timer_event are interchangeable within the event family. */
const EVENT_FAMILY = new Set<string>(['event', 'dom_event', 'timer_event']);

// ---------------------------------------------------------------------------
// canConnect
// ---------------------------------------------------------------------------

/**
 * Determine whether two ports are type-compatible for a direct connection.
 *
 * Rules:
 * - null ports cannot receive edges.
 * - Event family: event / dom_event / timer_event are mutually compatible.
 * - Mutation: mutation_signal → trigger (directional; either order accepted
 *   here — direction is enforced by the edge's from/to semantics).
 * - All other types: strict equality.
 */
export function canConnect(portA: Port, portB: Port): boolean {
  const a = portA.type;
  const b = portB.type;

  // Event family interchangeable
  if (EVENT_FAMILY.has(a) && EVENT_FAMILY.has(b)) {
    return true;
  }

  // mutation_signal ↔ trigger
  if (
    (a === 'mutation_signal' && b === 'trigger') ||
    (a === 'trigger' && b === 'mutation_signal')
  ) {
    return true;
  }

  // Strict type match for everything else
  return a === b;
}

// ---------------------------------------------------------------------------
// dockShape
// ---------------------------------------------------------------------------

/**
 * Dock `dockedAtom` into the shape port `shapePortId` on `targetAtom`.
 *
 * Algorithm:
 * 1. Read the shape-port constraint `{ in: T, out: U }`.
 * 2. Find the primary "in" and "out" ports of `dockedAtom`.
 * 3. If T / U are the generic placeholders `"T"` / `"U"`, resolve them from
 *    the docked atom's concrete port types and propagate the resolved types
 *    back to every other port on `targetAtom` that still carries the
 *    placeholder (`list<T>` → `list<int>`, etc.).
 * 4. If T / U are concrete, verify the docked atom actually has matching ports.
 * 5. Set `shapePort.ref = dockedAtom.id` and return `true`.
 *    Return `false` on any validation failure.
 *
 * Note: this function mutates `targetAtom`'s ports in place (resolving
 * generic placeholders).  The assembler works on cloned atoms so the
 * originals are never modified.
 */
export function dockShape(
  targetAtom: Atom,
  shapePortId: string,
  dockedAtom: Atom,
): boolean {
  const shapePort = targetAtom.ports[shapePortId];

  if (shapePort === null || shapePort === undefined) return false;
  if (shapePort.type !== 'shape') return false;
  if (!shapePort.constraint) return false;

  const { in: constraintIn, out: constraintOut } = shapePort.constraint;

  // Collect the docked atom's in-direction and out-direction ports
  const dockedPorts = Object.entries(dockedAtom.ports).filter(
    (entry): entry is [string, Port] => entry[1] !== null,
  );

  const dockedInPorts = dockedPorts
    .filter(([, p]) => p.direction === 'in')
    .map(([, p]) => p);
  const dockedOutPorts = dockedPorts
    .filter(([, p]) => p.direction === 'out')
    .map(([, p]) => p);

  if (dockedInPorts.length === 0 || dockedOutPorts.length === 0) return false;

  // Generic type variables: "T" (input side) and "U" (output side)
  const isGenericIn = constraintIn === 'T';
  const isGenericOut = constraintOut === 'U';

  // Resolve concrete types: if generic, take the first port; else verify match
  const resolvedIn: string = isGenericIn
    ? (dockedInPorts[0].type as string)
    : constraintIn;

  const resolvedOut: string = isGenericOut
    ? (dockedOutPorts[0].type as string)
    : constraintOut;

  // Verify the docked atom has the required port types
  const hasMatchingIn = dockedInPorts.some((p) => (p.type as string) === resolvedIn);
  const hasMatchingOut = dockedOutPorts.some((p) => (p.type as string) === resolvedOut);

  if (!hasMatchingIn || !hasMatchingOut) return false;

  // Propagate resolved generics back to target atom's other data ports
  if (isGenericIn || isGenericOut) {
    for (const [portKey, port] of Object.entries(targetAtom.ports)) {
      if (port === null || portKey === shapePortId) continue;

      let updated = port.type as string;
      if (isGenericIn) {
        updated = updated.replace(/\bT\b/g, resolvedIn);
      }
      if (isGenericOut) {
        updated = updated.replace(/\bU\b/g, resolvedOut);
      }
      // Only mutate if something actually changed (avoids needless churn)
      if (updated !== (port.type as string)) {
        port.type = updated;
      }
    }
  }

  // Dock: record the reference on the shape port
  shapePort.ref = dockedAtom.id;
  return true;
}

// ---------------------------------------------------------------------------
// validateEdge
// ---------------------------------------------------------------------------

/**
 * Validate a single edge within the context of a set of atoms.
 *
 * Edge-type dispatch:
 * - `data` / `event` / `mutation`  →  canConnect(fromPort, toPort)
 * - `shape`                        →  dockShape(toAtom, to.portId, fromAtom)
 * - `feedback`                     →  from.atomId === to.atomId
 *
 * Returns `false` if any referenced atom or port is missing.
 */
export function validateEdge(edge: Edge, atoms: Atom[]): boolean {
  const fromAtom = atoms.find((a) => a.id === edge.from.atomId);
  const toAtom = atoms.find((a) => a.id === edge.to.atomId);

  if (!fromAtom || !toAtom) return false;

  switch (edge.type) {
    case 'data':
    case 'event':
    case 'mutation': {
      const fromPort = fromAtom.ports[edge.from.portId];
      const toPort = toAtom.ports[edge.to.portId];
      if (!fromPort || !toPort) return false;
      return canConnect(fromPort, toPort);
    }

    case 'shape': {
      // from.atomId = the atom being docked; to.portId = the shape port key
      return dockShape(toAtom, edge.to.portId, fromAtom);
    }

    case 'feedback': {
      // Feedback edges are only valid within the same atom
      return edge.from.atomId === edge.to.atomId;
    }

    default:
      return false;
  }
}
