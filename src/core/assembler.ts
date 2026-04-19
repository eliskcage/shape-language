/**
 * Shape Language — Phase 3 Assembler
 *
 * assembleMolecule(atoms, edges) → Molecule | Error
 *
 * Validates every edge in the proposed molecule, resolves generic type
 * parameters on shape ports, and returns a fully assembled Molecule or an
 * Error describing the first validation failure.
 */

import { Atom, Edge, Molecule } from './types';
import { validateEdge } from './portMatcher';

// ---------------------------------------------------------------------------
// Deep-clone helpers
// ---------------------------------------------------------------------------

/**
 * Produce a deep copy of an Atom so that assembly-time mutations (generic
 * resolution, shape-port ref setting) do not affect the original atom.
 */
function cloneAtom(atom: Atom): Atom {
  return JSON.parse(JSON.stringify(atom)) as Atom;
}

// ---------------------------------------------------------------------------
// assembleMolecule
// ---------------------------------------------------------------------------

/**
 * Assemble a Molecule from a list of atoms and a list of proposed edges.
 *
 * For each edge:
 * - data / event / mutation  →  validated via canConnect
 * - shape                    →  docked via dockShape (mutates the cloned atom)
 * - feedback                 →  from.atomId must equal to.atomId
 *
 * If any edge fails validation the function returns an Error with a
 * human-readable description of the failure.
 *
 * On success, returns a Molecule with:
 * - all edges annotated with `validation: "matched"`
 * - generic type placeholders resolved on all relevant ports
 */
export function assembleMolecule(
  atoms: Atom[],
  edges: Edge[],
): Molecule | Error {
  // Work on cloned atoms so originals remain immutable
  const workingAtoms = atoms.map(cloneAtom);

  const assembledEdges: Edge[] = [];

  for (const edge of edges) {
    const valid = validateEdge(edge, workingAtoms);
    if (!valid) {
      return new Error(
        `Invalid edge: { atomId: "${edge.from.atomId}", portId: "${edge.from.portId}" }` +
          ` → { atomId: "${edge.to.atomId}", portId: "${edge.to.portId}" }` +
          ` (type: "${edge.type}")`,
      );
    }
    assembledEdges.push({ ...edge, validation: 'matched' });
  }

  return {
    id: `molecule-${Date.now()}`,
    atoms: workingAtoms,
    edges: assembledEdges,
  };
}
