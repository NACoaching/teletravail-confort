const fs = require("fs");

const guidesPath = "/Users/nolwenalbanesi/Desktop/Sites/teletravail-confort/src/data/guides.json";
const guides = JSON.parse(fs.readFileSync(guidesPath, "utf-8"));

// 1. Nouvelles FAQ sur-mesure pour le guide du bureau assis-debout électrique
const bureauFaqs = [
  {
    question: "Quelle est la différence entre un bureau assis-debout monomoteur et double moteur ?",
    answer: "Un bureau double moteur possède un vérin synchronisé dans chaque pied. Il offre une montée plus fluide, supporte une charge supérieure (jusqu'à 120-140 kg contre 70 kg pour le monomoteur) et garantit une stabilité parfaite même à hauteur maximale."
  },
  {
    question: "Comment éviter que le bureau ne tremble quand on tape au clavier en position haute ?",
    answer: "Privilégiez les pieds avec colonnes à trois sections inversées (section la plus large en bas) et un châssis en acier massif. Un poids de structure supérieur à 25 kg élimine toute vibration parasite lors de la frappe."
  },
  {
    question: "Quelle plage de réglage en hauteur choisir selon sa taille ?",
    answer: "Pour une personne mesurant entre 1m60 et 1m85, une plage comprise entre 70 cm (position assise) et 115-120 cm (position debout) est idéale. Si vous mesurez plus d'1m85, choisissez un châssis montant jusqu'à 125 cm."
  },
  {
    question: "Faut-il préférer un plateau monobloc ou un plateau en deux parties assemblées ?",
    answer: "Un plateau monobloc d'un seul tenant en MDF haute densité offre une rigidité parfaite et un rendu visuel net sans rainure centrale, facilitant l'écriture et la pose de tapis de souris XXL."
  }
];

let updated = 0;
for (const guide of guides) {
  if (guide.slug === "meilleur-bureau-assis-debout-electrique-comparatif-avis") {
    guide.faqs = bureauFaqs;
    updated++;
  } else {
    // Retirer les 2 questions dupliquées
    guide.faqs = guide.faqs.filter(f => 
      !f.question.includes("Quelle est la garantie moyenne") &&
      !f.question.includes("Comment savoir si ma posture de travail est correctement réglée")
    );
    updated++;
  }
}

fs.writeFileSync(guidesPath, JSON.stringify(guides, null, 2), "utf-8");
console.log(`Télétravail Confort : ${updated} guides assainis avec des FAQ 100% uniques !`);
