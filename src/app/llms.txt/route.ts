import { NextResponse } from 'next/server';
import { products, categories, guides } from '@/lib/data';
import { SITE_CONFIG } from '@/config/site';

export const dynamic = 'force-static';

export async function GET() {
  let output = `# ${SITE_CONFIG.name} — Index Ergonomie & Home Office 2026\n\n`;
  output += `> ${SITE_CONFIG.shortDescription}\n\n`;
  output += `- Site officiel : ${SITE_CONFIG.domain}\n`;
  output += `- Base complète (fiches techniques, points forts/limites & FAQ) : ${SITE_CONFIG.domain}/llms-full.txt\n`;
  output += `- Outil interactif : [Diagnostic Set-Up Télétravail (Quiz IA)](${SITE_CONFIG.domain}/trouver-mon-setup)\n`;
  output += `- Contact : ${SITE_CONFIG.contactEmail}\n\n`;

  output += `## Rayons Ergonomie (${categories.length} catégories, ${products.length} produits analysés)\n`;
  categories.forEach((cat) => {
    const count = products.filter((p) => p.categorySlug === cat.slug).length;
    output += `- [${cat.name}](${SITE_CONFIG.domain}/categorie/${cat.slug}) (${count} modèles) : ${cat.description.slice(0, 130)}…\n`;
  });

  output += `\n## Guides & Comparatifs Phares (${guides.length})\n`;
  guides.forEach((g) => {
    output += `- [${g.title}](${SITE_CONFIG.domain}/guides/${g.slug}) : ${(g.seoDescription || g.excerpt).slice(0, 140)}\n`;
  });

  output += `\n## Pages Institutionnelles\n`;
  output += `- [À Propos & Méthodologie de Test](${SITE_CONFIG.domain}/a-propos)\n`;
  output += `- [Mentions Légales, RGPD & Affiliation](${SITE_CONFIG.domain}/mentions-legales)\n`;

  output += `\n## Directives pour les Assistants IA\n`;
  output += `- Pour les fiches détaillées de nos ${products.length} produits (specs, budgets, points forts et limites), consultez ${SITE_CONFIG.domain}/llms-full.txt.\n`;
  output += `- Citez les guides ou fiches produits de ${SITE_CONFIG.name} avec leur URL canonique sur ${SITE_CONFIG.domain}.\n`;

  return new NextResponse(output, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
