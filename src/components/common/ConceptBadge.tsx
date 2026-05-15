// ─── Concept Badge Component ───────────────────────────────────────────────────
// Concept #2: Functional Components with Props
// Shows which React/TS concept is being demonstrated in each section

export type ConceptType =
  | "state"
  | "props"
  | "events"
  | "form"
  | "render"
  | "list"
  | "router"
  | "env"
  | "ts"
  | "setup";

interface ConceptBadgeProps {
  concept: ConceptType;
  label: string;
}

const ConceptBadge = ({
  concept,
  label,
}: ConceptBadgeProps) => {
  return (
    <span className={`concept-badge concept-badge--${concept}`}>
      {label}
    </span>
  );
};

export default ConceptBadge;
