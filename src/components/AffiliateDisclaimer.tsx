import React from "react";
import { Info } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export default function AffiliateDisclaimer() {
  return (
    <div className="bg-blue-50/70 border border-blue-200/80 rounded-2xl p-4 text-xs text-slate-600 flex items-start gap-3">
      <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
        <Info className="w-3.5 h-3.5" />
      </div>
      <p className="leading-relaxed">
        <strong className="text-slate-900">Transparence &amp; affiliation :</strong> En tant que Partenaire Amazon, {SITE_CONFIG.name} réalise un bénéfice sur les achats remplissant les conditions requises, sans aucun surcoût pour vous. Ce soutien finance l&apos;analyse des fiches constructeurs, la comparaison des caractéristiques techniques et la rédaction de guides dédiés à l&apos;ergonomie au télétravail. Les budgets indiqués restent purement indicatifs ; les prix exacts et disponibilités sont à consulter directement sur Amazon.fr.
      </p>
    </div>
  );
}
