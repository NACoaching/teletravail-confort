import React from "react";
import Link from "next/link";
import { ArrowLeft, Monitor } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact — Télétravail Confort",
  description: `Une question sur un bureau assis-debout, une chaise ergonomique ou une mise à jour produit ? Écrivez à Nolwen Albanesi, éditeur de ${SITE_CONFIG.name}.`,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/contact`,
  },
  openGraph: {
    title: `Contact | ${SITE_CONFIG.name}`,
    description: `Contactez l'éditeur de ${SITE_CONFIG.name} pour signaler une évolution technique ou suggérer un matériel de bureau à analyser.`,
    url: `${SITE_CONFIG.domain}/contact`,
    siteName: SITE_CONFIG.name,
    images: [{ url: "/og-default.jpg", width: 1200, height: 630, alt: SITE_CONFIG.name }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact | ${SITE_CONFIG.name}`,
    description: `Contactez l'éditeur de ${SITE_CONFIG.name} pour signaler une évolution technique ou suggérer un matériel de bureau à analyser.`,
    images: ["/og-default.jpg"],
  },
};

export default function ContactPage() {
  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_CONFIG.domain },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_CONFIG.domain}/contact` },
    ],
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-[#75645b] hover:text-blue-600">
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Retour à l&apos;accueil</span>
      </Link>

      <div className="bandeau-doux rounded-[2.5rem] p-7 sm:p-10 border border-[#efe4da] space-y-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
          <Monitor className="w-4 h-4" />
          <span>Ligne directe bureau &amp; ergonomie</span>
        </span>
        <h1 className="titre text-3xl font-bold text-[#3d2f2a]">
          Écrire à l&apos;éditeur de {SITE_CONFIG.name}
        </h1>
        <p className="text-sm text-[#75645b] leading-relaxed">
          Une charge maximale qui a changé sur un châssis motorisé, un modèle de chaise ergonomique que vous utilisez au quotidien et aimeriez voir comparé, ou une coquille repérée dans un guide ? Envoyez-nous un message direct.
        </p>
      </div>

      <div className="craft-card rounded-[2rem] p-6 sm:p-8 text-xs sm:text-sm leading-relaxed space-y-6 text-[#75645b]">
        <section className="space-y-3">
          <h2 className="titre text-lg font-bold text-[#3d2f2a]">Nous joindre par e-mail</h2>
          <p>
            Vous pouvez écrire directement à{" "}
            <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="font-semibold text-blue-600 hover:underline">
              {SITE_CONFIG.contactEmail}
            </a>{" "}
            ou préparer votre message ci-dessous :
          </p>
          <ContactForm defaultEmail={SITE_CONFIG.contactEmail} />
        </section>

        <section className="pt-4 border-t border-[#efe4da] space-y-2">
          <h2 className="titre text-lg font-bold text-[#3d2f2a]">Éditeur &amp; cadre de fonctionnement</h2>
          <p>
            Ce site est édité en indépendant par <strong>Nolwen Albanesi – Entrepreneur Individuel (EI)</strong>, domicilié à 63500 Orbeil, France — SIRET <strong>991 351 032 00024</strong> (SIREN : 991 351 032).
          </p>
          <p className="text-xs">
            Pour un vérin défectueux, un plateau abîmé à la livraison ou un retour Amazon.fr, contactez directement le vendeur ou le support Amazon (nous ne sommes pas commerçant). Toutes nos informations réglementaires figurent dans nos{" "}
            <Link href="/mentions-legales" className="font-semibold text-blue-600 hover:underline">
              mentions légales
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
