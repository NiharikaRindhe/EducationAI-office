import PhysicsHub from "./PhysicsHub/PhysicsHub";

/**
 * PhysicsLab — Class 9–10 Science Studio
 * Embedded standalone lab honoring §8 and §10 of DESIGN.md
 */
export default function PhysicsLab() {
  return (
    <main
      className="lab-embed physics-lab relative flex-1 min-h-0 w-full h-full overflow-hidden text-slate-800"
      data-batch="3"
      data-module="physics"
    >
      <PhysicsHub />
    </main>
  );
}
