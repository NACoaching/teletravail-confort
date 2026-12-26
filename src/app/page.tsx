import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  Monitor,
  Armchair,
  Layers,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  Flame,
  HelpCircle,
  Star,
  ShieldCheck,
  Zap,
  ShoppingBag,
} from "lucide-react";
import { products, guides, categories } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import AffiliateDisclaimer from "@/components/AffiliateDisclaimer";
import CraftDoodles from "@/components/CraftDoodles";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  alternates: {
    canonical: null,
  },
};

export default function HomePage() {
  const bureauxProducts = products.filter((p) => p.categorySlug === "bureaux-assis-debout");
  const chaisesProducts = products.filter((p) => p.categorySlug === "chaises-ergonomiques");
  const supportsProducts = products.filter((p) => p.categorySlug === "supports-bras-ecrans");
  const accessoiresProducts = products.filter((p) => p.categorySlug === "accessoires-ergonomie");

  const getProductCountBySlug = (slug: string) => {
    switch (slug) {
      case "bureaux-assis-debout":
        return bureauxProducts.length;
      case "chaises-ergonomiques":
        return chaisesProducts.length;
      case "supports-bras-ecrans":
        return supportsProducts.length;
      case "accessoires-ergonomie":
        return accessoiresProducts.length;
      default:
        return 0;
    }
  };

  const jsonLdHome = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.domain}/#website`,
        url: SITE_CONFIG.domain,
        name: SITE_CONFIG.name,
        description: SITE_CONFIG.shortDescription,
        inLanguage: "fr-FR",
        publisher: {
          "@id": `${SITE_CONFIG.domain}/#organization`,
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.domain}/#organization`,
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.domain,
        sameAs: [SITE_CONFIG.social.pinterest],
        logo: {
          "@type": "ImageObject",
          url: `${SITE_CONFIG.domain}/icon-512.png`,
          width: 512,
          height: 512,
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: SITE_CONFIG.contactEmail,
          contactType: "customer service",
          availableLanguage: "French",
        },
      },
    ],
  };
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Layers":
        return <Monitor className="w-5 h-5" />;
      case "Sparkles":
        return <Armchair className="w-5 h-5" />;
      case "PenTool":
        return <Layers className="w-5 h-5" />;
      case "Palette":
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  const getCategoryStyles = (slug: string) => {
    switch (slug) {
      case "bureaux-assis-debout":
        return {
          cardBg: "bg-gradient-to-br from-blue-50/80 via-white to-blue-50/40",
          border: "border-blue-200/80 hover:border-blue-500",
          hoverShadow: "hover:shadow-[0_16px_32px_-8px_rgba(37,99,235,0.2)]",
          pillBg: "bg-blue-600 text-white shadow-xs",
          iconBg: "bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-md shadow-blue-500/25",
          tag: "01 / BUREAUX",
          accentColor: "#2563eb",
          arrowHover: "group-hover:text-blue-600",
          toolsCount: "Motorisés, compacts & bureaux d'angle",
        };
      case "chaises-ergonomiques":
        return {
          cardBg: "bg-gradient-to-br from-emerald-50/80 via-white to-emerald-50/40",
          border: "border-emerald-200/80 hover:border-emerald-500",
          hoverShadow: "hover:shadow-[0_16px_32px_-8px_rgba(16,185,129,0.2)]",
          pillBg: "bg-emerald-600 text-white shadow-xs",
          iconBg: "bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-500/25",
          tag: "02 / CHAISES",
          accentColor: "#10b981",
          arrowHover: "group-hover:text-emerald-600",
          toolsCount: "Soutien lombaire 3D & maille respirante",
        };
      case "supports-bras-ecrans":
        return {
          cardBg: "bg-gradient-to-br from-indigo-50/80 via-white to-indigo-50/40",
          border: "border-indigo-200/80 hover:border-indigo-500",
          hoverShadow: "hover:shadow-[0_16px_32px_-8px_rgba(99,102,241,0.2)]",
          pillBg: "bg-indigo-600 text-white shadow-xs",
          iconBg: "bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-md shadow-indigo-500/25",
          tag: "03 / SUPPORTS",
          accentColor: "#6366f1",
          arrowHover: "group-hover:text-indigo-600",
          toolsCount: "Bras articulés vérin à gaz & supports laptop",
        };
      case "accessoires-ergonomie":
      default:
        return {
          cardBg: "bg-gradient-to-br from-amber-50/80 via-white to-amber-50/40",
          border: "border-amber-200/80 hover:border-amber-500",
          hoverShadow: "hover:shadow-[0_16px_32px_-8px_rgba(245,158,11,0.2)]",
          pillBg: "bg-amber-600 text-white shadow-xs",
          iconBg: "bg-gradient-to-br from-amber-600 to-orange-600 text-white shadow-md shadow-amber-500/25",
          tag: "04 / ACCESSOIRES",
          accentColor: "#d97706",
          arrowHover: "group-hover:text-amber-600",
          toolsCount: "Lampes screenbars, repose-pieds & passe-câbles",
        };
    }
  };

  return (
    <div className="relative overflow-hidden min-h-screen text-slate-900 craft-dot-pattern">
      <link rel="canonical" href={`${SITE_CONFIG.domain}/`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdHome) }}
      />
      <CraftDoodles />
      {/* Hero Section: Design Sobre, Épuré & Plus Compact */}
      <section className="pt-3 pb-6 px-4 sm:px-6 relative">
        <div className="mx-auto max-w-5xl rounded-2xl sm:rounded-3xl bg-gradient-to-b from-white via-slate-50 to-blue-50/30 border border-slate-200/90 py-6 px-5 sm:py-8 sm:px-10 shadow-[0_12px_36px_-12px_rgba(15,23,42,0.06)] relative overflow-hidden text-center">
          {/* Subtle radial glow */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl mx-auto space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold tracking-wide">
              <Zap className="w-3.5 h-3.5 text-blue-600" />
              <span>Le Guide du Set-Up Ergonomique &amp; Home Office 2026</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-black text-slate-900 tracking-tight leading-snug">
              Travaillez sans douleur, libérez votre espace et{" "}
              <span className="text-blue-600">
                adoptez la bonne posture.
              </span>
            </h1>

            <p className="text-slate-600 text-xs sm:text-sm sm:leading-relaxed max-w-2xl mx-auto">
              Bureaux assis-debout silencieux, chaises en maille respirante, tapis de marche, bras d&apos;écrans et périphériques ergonomiques : nos sélections testées et comparatifs indépendants pour aménager un poste de travail sain et productif.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <Link
                href="#boutique"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-md shadow-slate-900/20 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-blue-400" />
                <span>Explorer la Boutique ({products.length})</span>
                <ArrowRight className="w-4 h-4 text-blue-400" />
              </Link>

              <Link
                href="/trouver-mon-setup"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-500/25 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Diagnostic IA : Trouver mon Set-Up Idéal</span>
              </Link>

              <Link
                href="/guides"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-bold text-xs sm:text-sm transition-all shadow-2xs"
              >
                <BookOpen className="w-4 h-4 text-blue-600" />
                <span>Guides &amp; Tests ({guides.length})</span>
              </Link>
            </div>

            {/* Badges Trust */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-4 text-[11px] sm:text-xs text-slate-500 border-t border-slate-200/80 max-w-xl mx-auto">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                Tests de stabilité et niveau sonore
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                Spécial petits espaces &amp; appartements
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                100% sélections indépendantes 2026
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid Section */}
      <section className="py-10 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-extrabold uppercase tracking-wider">
            <ShoppingBag className="w-3.5 h-3.5 text-blue-600" />
            <span>La Boutique • {products.length} équipements testés</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Choisissez votre rayon boutique
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Du bureau motorisé au support d&apos;écran, accédez directement à nos sélections par catégorie.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => {
            const styles = getCategoryStyles(cat.slug);
            const Icon = getCategoryIcon(cat.icon);
            const count = getProductCountBySlug(cat.slug);
            return (
              <Link
                key={cat.slug}
                href={`/categorie/${cat.slug}`}
                className={`group relative rounded-2xl p-5 border-2 transition-all duration-300 ${styles.cardBg} ${styles.border} ${styles.hoverShadow} hover:-translate-y-1 flex flex-col justify-between shadow-2xs`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[10px] font-extrabold tracking-wider px-2.5 py-0.5 rounded-full ${styles.pillBg}`}>
                      {styles.tag}
                    </span>
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${styles.iconBg} group-hover:scale-105 transition-transform`}>
                      {Icon}
                    </div>
                  </div>

                  <h3 className={`text-base font-bold text-slate-900 transition mb-1.5 ${styles.arrowHover}`}>
                    {cat.name}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between gap-2 text-xs font-bold">
                  <span className="text-[11px] font-semibold text-slate-500">{count} références</span>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-800 shadow-2xs transition ${styles.arrowHover}`}>
                    <span>Ouvrir</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Boutique Showcase Section par Rayon */}
      <div id="boutique" className="scroll-mt-24 py-6 px-4 sm:px-6 max-w-6xl mx-auto space-y-10">
        {/* Bandeau Boutique & Accès Rapide */}
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-6 sm:p-8 border border-blue-500/30 shadow-xl space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs font-extrabold uppercase tracking-wider mb-2.5">
                <ShoppingBag className="w-3.5 h-3.5 text-blue-300" />
                <span>La Boutique Home Office • {products.length} Références</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Nos Rayons Boutique : Les Références Fiables 2026
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-2xl">
                Des équipements testés pour leur stabilité, leur silence et leur ergonomie. Sautez directement vers le rayon qui vous intéresse :
              </p>
            </div>
            <Link
              href="/trouver-mon-setup"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:brightness-110 text-white text-xs font-extrabold transition shadow-md shrink-0 self-start md:self-auto"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Besoin d&apos;aide ? Quiz IA</span>
            </Link>
          </div>

          {/* Quick-jump pills */}
          <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
            <a
              href="#bureaux"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-blue-600 text-white text-xs font-bold border border-white/15 transition-colors"
            >
              <Monitor className="w-3.5 h-3.5 text-blue-300" />
              <span>Bureaux ({bureauxProducts.length})</span>
            </a>
            <a
              href="#chaises"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-emerald-600 text-white text-xs font-bold border border-white/15 transition-colors"
            >
              <Armchair className="w-3.5 h-3.5 text-emerald-300" />
              <span>Chaises ({chaisesProducts.length})</span>
            </a>
            <a
              href="#supports"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-indigo-600 text-white text-xs font-bold border border-white/15 transition-colors"
            >
              <Layers className="w-3.5 h-3.5 text-indigo-300" />
              <span>Supports Écrans ({supportsProducts.length})</span>
            </a>
            <a
              href="#accessoires"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-amber-600 text-white text-xs font-bold border border-white/15 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Accessoires ({accessoiresProducts.length})</span>
            </a>
          </div>
        </div>

        {/* Rayon 01 : Bureaux Assis-Debout */}
        <section id="bureaux" className="scroll-mt-24 rounded-3xl bg-white p-5 sm:p-8 border-2 border-blue-200/90 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold mb-2">
                <Monitor className="w-3.5 h-3.5" />
                <span>01 / Boutique Bureaux Assis-Debout</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Bureaux Motorisés, Compacts &amp; Convertisseurs
              </h2>
            </div>
            <Link
              href="/categorie/bureaux-assis-debout"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold transition-colors shadow-xs shrink-0 self-start sm:self-auto"
            >
              <span>Voir les {bureauxProducts.length} bureaux</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bureauxProducts.slice(0, 3).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Rayon 02 : Chaises Ergonomiques */}
        <section id="chaises" className="scroll-mt-24 rounded-3xl bg-white p-5 sm:p-8 border-2 border-emerald-200/90 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold mb-2">
                <Armchair className="w-3.5 h-3.5" />
                <span>02 / Boutique Chaises Ergonomiques</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Fauteuils Maille Respirante &amp; Soutien Lombaire
              </h2>
            </div>
            <Link
              href="/categorie/chaises-ergonomiques"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors shadow-xs shrink-0 self-start sm:self-auto"
            >
              <span>Voir les {chaisesProducts.length} chaises</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chaisesProducts.slice(0, 3).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Rayon 03 : Supports & Bras d'Écrans */}
        <section id="supports" className="scroll-mt-24 rounded-3xl bg-white p-5 sm:p-8 border-2 border-indigo-200/90 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold mb-2">
                <Layers className="w-3.5 h-3.5" />
                <span>03 / Boutique Supports &amp; Bras d&apos;Écrans</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Bras Articulés Vérin à Gaz &amp; Stands PC Portable
              </h2>
            </div>
            <Link
              href="/categorie/supports-bras-ecrans"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold transition-colors shadow-xs shrink-0 self-start sm:self-auto"
            >
              <span>Voir les {supportsProducts.length} supports</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supportsProducts.slice(0, 3).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Rayon 04 : Accessoires & Confort */}
        <section id="accessoires" className="scroll-mt-24 rounded-3xl bg-white p-5 sm:p-8 border-2 border-amber-200/90 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>04 / Boutique Accessoires &amp; Confort</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Tapis de Marche, Claviers Ergo, Lampes &amp; Visio
              </h2>
            </div>
            <Link
              href="/categorie/accessoires-ergonomie"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold transition-colors shadow-xs shrink-0 self-start sm:self-auto"
            >
              <span>Voir les {accessoiresProducts.length} accessoires</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {accessoiresProducts.slice(0, 6).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>

      {/* Guides & Comparatifs Section */}
      <section className="py-12 px-4 sm:px-6 max-w-6xl mx-auto bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 mb-12 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
              <BookOpen className="w-3.5 h-3.5 text-blue-600" />
              <span>Dossiers Conseils</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Nos guides d&apos;achat pour ne pas vous tromper
            </h2>
          </div>
          <Link
            href="/guides"
            className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
          >
            <span>Tous les guides</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {guides.map((g) => (
            <Link
              key={g.id}
              href={`/guides/${g.slug}`}
              className="group rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-200">
                <Image
                  src={g.featuredImageUrl}
                  alt={g.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-1">
                    {g.readingTime} de lecture
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition line-clamp-2">
                    {g.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1.5">
                    {g.excerpt}
                  </p>
                </div>
                <div className="pt-3 mt-3 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-blue-600">
                  <span>Lire le comparatif</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Affiliate Transparency Disclaimer */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-12">
        <AffiliateDisclaimer />
      </section>
    </div>
  );
}
