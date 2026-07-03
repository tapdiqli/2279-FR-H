import type { Operateur } from "@/services/flux";
import { scorePct, scoreEtoiles } from "@/services/notation";
import { OperateurCard } from "./OperateurCard";

const POOL = [
  "Plateforme régulée",
  "Conditions compétitives",
  "Large choix de sports",
  "Application mobile fluide",
  "Direct disponible",
  "Interface claire",
];

function pointsPour(i: number) {
  return ["Plateforme régulée", POOL[(i + 1) % POOL.length], POOL[(i + 3) % POOL.length]];
}

export function TableauCotes({
  operateursBureau,
  operateursMobile,
}: {
  operateursBureau: Operateur[];
  operateursMobile: Operateur[];
}) {
  return (
    <>
      <div className="hidden flex-col gap-3 lg:flex">
        {operateursBureau.map((op, i) => (
          <OperateurCard key={`d-${op.id}`} operateur={op} rang={i + 1} score={scorePct(i + 1)} etoiles={scoreEtoiles(i + 1)} points={pointsPour(i)} />
        ))}
      </div>
      <div className="flex flex-col gap-3 lg:hidden">
        {operateursMobile.map((op, i) => (
          <OperateurCard key={`m-${op.id}`} operateur={op} rang={i + 1} score={scorePct(i + 1)} etoiles={scoreEtoiles(i + 1)} points={pointsPour(i)} />
        ))}
      </div>
    </>
  );
}
