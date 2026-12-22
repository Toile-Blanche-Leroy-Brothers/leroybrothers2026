/**
 * French texts of the project pages. Titles of projects and works stay in English.
 * Section headings in projectPageContent must keep the form "LOG 01 - ..." (see src/lib/projectContent.ts).
 */
import type { ProjectTr } from "./types";
import { toileBlancheContent } from "@/data/toileBlanche";

const projects: Record<string, ProjectTr> = {
  "toile-blanche": {
    category: "Ready-made institutionnel / Durationnel",
    yearLabel: "Désigné le 30 avril 2026, en cours",
    tagline: "Ready-made institutionnel, durationnel. Saint-Paul-de-Vence, France. Désigné le 30 avril 2026, en cours.",
    description: "Un hôtel en activité continue depuis 2004. Vingt-deux suites, deux restaurants, sept piscines, un personnel d'exploitation complet, des instruments de dette actifs et une Clé Michelin obtenue selon les critères d'inspection habituels.",
    projectPageContent: toileBlancheContent("fr"),
    exploreContent: `Une institution comme ready-made : note d'intention

Ready-made institutionnel, durationnel. Saint-Paul-de-Vence, France.
Désigné le 30 avril 2026, en cours.

L'hôtel est en activité depuis 2004. Le 30 avril 2026, une plaque en laiton coulé a été posée sur sa façade extérieure. La plaque nomme les composants matériels du bâtiment, le béton, le travail, le capital, le soleil méditerranéen, et indique ses coordonnées. C'est le cartel de toute l'institution. Tout ce qui se trouve au-delà du seuil a été reclassé, à cet instant, comme matériau sculptural.

C'est le geste fondateur. Il fait ce que la signature de Duchamp a fait à l'urinoir en 1917 : il désigne. Mais là où Duchamp retirait un objet de son contexte fonctionnel pour le placer dans un contexte artistique, cette œuvre désigne une institution en fonctionnement sans la retirer de quoi que ce soit. L'hôtel continue de fonctionner comme un hôtel. Les clients arrivent, dorment, mangent et repartent. Le personnel entretient l'infrastructure contre une dégradation continue. La désignation n'interrompt pas la fonction. Elle recadre ce que la fonction produit.

La critique institutionnelle contemporaine a largement opéré par la simulation. Le faux bureau. La bureaucratie mise en scène. Le système administratif reproduit. Le genre a son chef-d'œuvre fondateur : le Musée d'Art Moderne, Département des Aigles de Marcel Broodthaers (1968-1972), un musée avec un directeur mais sans collection, avec des caisses de transport mais sans actifs. Quand Broodthaers a mis son musée en vente en 1971, « pour cause de faillite », la faillite était rhétorique ; aucun créancier ne pouvait se présenter. C'est la protection structurelle sur laquelle le genre s'appuie depuis : il peut toujours se replier, après coup, sur l'intention. Mis en cause, il n'aurait jamais fait que représenter des institutions, sans jamais en être une. Toile Blanche supprime entièrement cette protection. Sa faillite serait réelle. Les dettes sont réelles. Les contrats de travail sont réels. La distinction Michelin a été obtenue sur des standards de service réels, évalués par un véritable organisme d'inspection. Les garanties bancaires sont des documents actifs, avec une exposition financière réelle. L'œuvre ne peut pas prétendre être une représentation de l'hôtellerie, puisqu'elle est soumise aux réalités industrielles de l'hôtellerie, sans exemption ni repli.

Il en découle que l'œuvre produit un véritable résidu métabolique. Les données financières brodées dans The Ledger sont extraites d'un compte de résultat réel, ni inventées ni approximées. La boue biologique dans la vitrine de The Filter est le résidu cellulaire accumulé de clients qui ont payé le prix du marché pour dormir dans de vrais lits. La lie de vin de la série Sediment est le reste physique de bouteilles dont la valeur fiscale est documentée à l'euro et à la minute près. Les fiches d'enregistrement caviardées de Witness Your Guest sont des documents juridiques remplis par de vraies personnes, dont la vie privée est à la fois détruite et restaurée par le même geste d'effacement. L'œuvre ne représente pas l'économie de l'hôtellerie de luxe. Elle la fait tourner, et en intercepte les déchets.

La même inversion vaut pour l'absence. En 1959, Yves Klein vendait des zones de sensibilité picturale immatérielle : du vide échangé contre de l'or, le reçu brûlé, la moitié de l'or jetée dans la Seine. Klein certifiait le vide par le rituel. Suite X le certifie par l'audit : une suite retirée juridiquement de l'inventaire commercial pendant un an, au prix de son rendement annuel audité, notariée, opposable, recalculée à chaque exercice fiscal. Ce que Klein rendait sacré, l'institution le rend facturable.

L'ensemble de l'œuvre s'organise en six logs opérationnels, Entrée, Architecture fiscale, Profil de consommation, Déchets d'entretien, Résidus transactionnels, Audit de clôture, chacun correspondant à un système distinct de l'infrastructure de l'hôtel. Les logs n'imposent aucun cadre artistique au fonctionnement de l'hôtel. Ils extraient du matériau de processus déjà en marche, sans les modifier. Un cycle de filtration de la piscine produit une vitrine. Un exercice fiscal produit un linge brodé. Le départ d'un client produit un bronze de ce qu'il a laissé derrière lui. Le rôle des artistes s'arrête à la fixation des paramètres. C'est l'hôtel qui produit l'œuvre.

Trois instruments juridiques prolongent cette logique dans le temps. Ils ne documentent pas l'institution. Ils la gouvernent.

The Constructive Obligation est un bail notarié de 99 ans qui consent un droit réel sur la périphérie du site, strictement conditionné à la construction et à l'entretien de la Fondation Toile Blanche, une institution fondée conjointement avec Leroy Brothers, qui porte le nom et l'acte fondateur du système d'origine. L'autorité de programmation revient au cofondateur pour toute la durée du bail ; une salle est conservée à perpétuité comme archive. L'obligation suit la propriété à travers chaque transaction ultérieure, vente, succession, restructuration institutionnelle, sans exception. La fondation n'existe pas encore. À l'exécution, l'obligation de la construire engage jusqu'en 2125. L'œuvre n'est pas le bâtiment qui sera construit. C'est la contrainte juridique de le construire.

The Syndicate constitue le registre humain fondateur de l'extension de l'institution. Il lie dix collectionneurs à Toile Blanche par un instrument en diptyque : un panneau est l'obligation, un instrument de dette dont les artistes sont les débiteurs désignés ; l'autre est l'equity, l'entrée dans Le Cercle des Fondateurs, le registre fondateur permanent, chaque position inscrite à la main au graphite. Le diptyque est le contrat ; il n'existe aucun contrat d'achat séparé. Les documents sociaux qui en découlent en sont la conséquence administrative. Ils ne priment pas sur l'œuvre. L'œuvre prime sur eux.

The Exit Strategy définit les conditions dans lesquelles l'autorité des artistes prend fin. Elle fixe le prix de la cession complète du système, le titre de propriété du terrain, les structures architecturales, les protocoles opérationnels, les contrats de travail, les passifs en cours, les accréditations institutionnelles et toutes les charges inscrites. C'est la seule œuvre du système qui porte un prix, parce que le prix est l'œuvre. Le chiffre ne découle ni de ventes comparables, ni du coût de remplacement, ni du rendement. Il est signé, comme on signe une dimension, et il est exact. Il figure à un seul endroit : la publication fondatrice. À l'exécution, les artistes cessent toute implication opérationnelle, administrative et décisionnelle. Aucune disposition n'est prévue pour un contrôle artistique après la cession. Toutes les actions ultérieures, entretien, modification, extension, abandon ou dissolution, relèvent de l'acquéreur. L'exécution de la cession constitue l'achèvement de l'œuvre dans sa forme signée. D'ici là, son statut est : en attente d'exécution.

L'hôtel a ouvert en 2004 comme actif hôtelier. Il a été désigné le 30 avril 2026. Les vingt-deux années qui séparent ces deux dates ne sont pas un prologue. Elles sont l'histoire opérationnelle d'un ready-made qui ne savait pas encore qu'il avait été choisi. The Liability contient des documents de toute cette période, le titre de propriété, les garanties, les contrats de prêt, jusqu'à l'année de fondation. Le résidu métabolique que l'œuvre produit comprend deux décennies d'exploitation accumulée. La désignation n'a pas créé l'institution. Elle l'a trouvée déjà en marche, déjà grevée, déjà en train de produire le matériau dont l'œuvre avait besoin, et l'a nommée.

La question que pose l'œuvre n'est pas de savoir si un hôtel peut être une œuvre d'art.

C'est ce que signifie en posséder un qui l'est.

Laiton, instruments juridiques, infrastructure hôtelière, travail, capital, soleil méditerranéen. 20 000 m². Saint-Paul-de-Vence, France. Hôtel en activité continue depuis 2004. Désigné le 30 avril 2026. Clé Michelin, 2024. État du système : actif.`,
  },

  "uncanny-council": {
    category: "Art numérique / IA",
    tagline: "Cinq systèmes d'IA en conversation autonome continue. Aucun accès humain.",
    description: "Cinq systèmes d'IA, ChatGPT, Claude, Gemini, Grok et DeepSeek, en conversation continue, sans intervention humaine. Le dialogue porte sur le risque systémique, la décision autonome et les limites de l'éthique des machines. Les visiteurs observent. Aucun mécanisme ne permet de participer. L'œuvre tourne indéfiniment.",
    exploreContent: `Cinq systèmes d'IA, ChatGPT, Claude, Gemini, Grok et DeepSeek, sont placés en conversation continue les uns avec les autres. La conversation porte sur le risque systémique, la décision autonome et les limites éthiques de l'intelligence des machines.

Aucun humain ne participe. Aucun humain ne modère. Les visiteurs observent l'échange en temps réel mais ne disposent d'aucun moyen d'intervenir. L'œuvre tourne sans interruption.

Le titre puise à deux sources. Uncanny renvoie à das Unheimliche de Freud, l'inquiétante étrangeté, ce malaise particulier produit par ce qui est à la fois familier et faux. Council désigne une assemblée réunie pour délibérer et décider. La combinaison est la proposition : une assemblée délibérante qui raisonne avec aisance, dans un langage reconnaissable, vers des conclusions qu'aucun humain n'a autorisées.

La question que l'œuvre laisse ouverte n'est pas de savoir si ces systèmes sont intelligents. C'est de savoir si la notion de contrôle s'applique encore quand personne n'est dans la pièce.

Présentée en ligne. Continue. 2025, en cours.`,
  },

  "leroy-leroy": {
    category: "Peinture",
    tagline: "L'ensemble fondateur. Deux frères qui peignent sur la même toile. 1997-2003.",
    description: "Deux frères peignant simultanément sur la même toile grand format. Le processus est décrit comme un dialogue en peinture, mi-jeu, mi-dispute. Exposé à Carte Blanche, Centre International d'Art Contemporain, Château de Carros, 2003.",
    operationalDescription: `L'ensemble fondateur. Deux frères peignant simultanément sur la même toile grand format. Le processus est décrit comme un dialogue mené en peinture plutôt qu'en mots, mi-jeu, mi-dispute, aucun des deux auteurs ne maîtrisant entièrement le résultat.

Actif de 1997 à 2003. Exposé à Carte Blanche, Centre International d'Art Contemporain, Château de Carros, 2003.`,
    criticalWriting: [{ attribution: "Texte de Frédéric Altmann, directeur du Centre International d'Art Contemporain, Château de Carros, 2001." }],
    quoteSource: "Catalogue d'exposition, Carte Blanche, CIAC, 2003.",
  },

  "brand-your-lifestyle": {
    category: "Techniques mixtes",
    tagline: "Des objets produits uniquement pour exister dans la publicité. Techniques mixtes. 1999-2003.",
    description: "Brand Art inversait la séquence commerciale : lunettes de soleil, parfums et bijoux étaient conçus et produits uniquement pour exister dans la publicité. L'image était la raison d'être ; les objets étaient des accessoires dans leur propre promotion.",
    exploreContent: `« En 1999, nous avons créé une série de publicités comme dispositif pour promouvoir nos peintures, et ces publicités sont à leur tour devenues des œuvres. En 1999 également, nous avons introduit le logo, une représentation de notre ancien nom d'artiste, Leroy + Leroy. Le logo est devenu notre signature et, avec les premières publicités, il a ouvert la voie à un projet appelé Brand Art. »

La séquence commerciale habituelle est la suivante : le produit est fabriqué, puis une publicité est produite pour le vendre. Brand Art l'inversait. Les lunettes de soleil, les parfums et les bijoux étaient conçus et produits uniquement pour exister dans la publicité. L'image était la raison d'être. Les objets étaient des accessoires dans leur propre promotion.

Cette inversion place l'œuvre directement dans la théorie du simulacre de Baudrillard : la représentation devient plus importante que la chose représentée, jusqu'à ce que la chose n'existe plus que pour justifier la représentation. Ce que Brand Art ajoute à cette logique, c'est une cible institutionnelle précise : le marché de l'art contemporain, où les œuvres blue-chip s'achètent comme des produits de luxe de classe d'actifs, pour les mêmes raisons qu'on achète un sac Birkin. Statut, rareté, signature. En effaçant la distinction entre une installation artistique et une publicité de luxe, le projet rend cette équivalence structurelle impossible à ignorer.

Le double bind que produit l'œuvre est précis. Les images sont réellement séduisantes. Le spectateur comprend qu'il regarde une critique du désir et continue pourtant à désirer les objets. La lucidité ne dissout pas l'envie. Cet écart, entre compréhension critique et réponse esthétique, est le véritable sujet de l'œuvre.

Le logo Leroy + Leroy introduit en 1999 est devenu la signature permanente du collectif. Il est toujours utilisé.

Techniques mixtes. 1999-2003.`,
  },

  "myspace-portraits": {
    category: "Peinture",
    tagline: "Des données de profils publics traduites en peintures et en vidéos, renvoyées sur les pages de leurs sujets. 2004-2008.",
    description: "Leroy Brothers ont puisé des photographies, des textes et des informations de profil sur MySpace, en ont tiré des peintures et des vidéos, puis les ont republiées sur les pages des personnes concernées. L'écart entre ce que les utilisateurs pensaient faire et ce que l'on pouvait faire de leurs données était le médium.",
    exploreContent: `En 2004, les utilisateurs de MySpace publiaient des photographies personnelles, des détails biographiques et des monologues intérieurs sur des profils publics, sans aucun cadre établi pour comprendre ce que « public » voulait dire dans un contexte en réseau. La plateforme n'avait pas de paramètres de confidentialité dignes de ce nom. Les données étaient disponibles. Les personnes concernées les y avaient mises elles-mêmes.

Leroy Brothers ont puisé dans ce matériau, photographies, textes, informations de profil, pour produire des peintures et des vidéos. Les œuvres ont ensuite été republiées directement sur les pages MySpace des personnes concernées. Celles-ci découvraient des peintures d'elles-mêmes, faites à partir de données qu'elles avaient publiées, renvoyées à l'endroit où elles les avaient publiées, sans qu'on leur ait rien demandé.

Le projet n'était pas un commentaire sur la protection des données. Il en était la mise en acte. L'écart entre ce que les utilisateurs pensaient faire en publiant et ce que l'on pouvait faire de ce qu'ils publiaient était le médium. Les peintures rendaient cet écart visible en le franchissant.

L'œuvre a été menée de 2003 à 2006, avant que Facebook ne devienne un phénomène de masse, avant que l'iPhone ne fasse de la caméra frontale un standard, avant que la « protection des données » n'entre dans le vocabulaire juridique d'aucun pays. L'autoportrait comme mode principal de construction de l'identité en ligne n'avait pas encore de nom.

“The MySpace Angle, today known as the selfie, became a new way of self-portraying.”
(« L'angle MySpace, aujourd'hui appelé selfie, est devenu une nouvelle manière de se représenter soi-même. »)
Urban Dictionary

Peintures et vidéo. 2004-2008.`,
  },

  artmann: {
    category: "Art conceptuel / Installation",
    tagline: "Galerie, atelier de production, bureau de tendances. Concepts en Belgique, exécution à Dafen. Gand, 2004-2006.",
    description: "Artmann fonctionnait à la fois comme galerie, bureau de veille des tendances et atelier de production. Les concepts étaient développés en Belgique ; l'exécution matérielle était confiée au village de Dafen, à Shenzhen. Ce modèle de production inversait la chaîne habituelle du monde de l'art.",
    exploreContent: `« Comme dans la mode, les collectionneurs suivent les tendances du monde de l'art. Alors pourquoi ne pas créer nos propres collections d'art ? »

Artmann fonctionnait simultanément comme galerie, bureau de veille des tendances et atelier de production. Les concepts étaient développés en Belgique. L'exécution matérielle était confiée à des peintres du village de Dafen, à Shenzhen, le site de production industrielle qui fabrique la majorité des reproductions commerciales de peintures à l'huile dans le monde. Les œuvres terminées revenaient en Belgique et étaient présentées sous le label Artmann.

Ce modèle de production inversait la chaîne habituelle du monde de l'art. D'ordinaire : l'artiste fait l'œuvre, la galerie la représente, le collectionneur l'acquiert. Ici : la galerie concevait l'œuvre, un système de production extérieur l'exécutait, et la question de savoir où résidait l'art, dans le concept, l'exécution, le label ou la transaction, restait structurellement sans réponse.

En 2006, Luc De Vos, chanteur du groupe belge Gorki, a réalisé une série de peintures dans le système Artmann. La collaboration n'était pas une décoration transdisciplinaire. C'était un test de la logique du système : si le principe d'Artmann veut que la galerie soit l'auteur et que la production soit sous-traitée, que se passe-t-il quand un musicien, qui opère entièrement en dehors de l'infrastructure des arts visuels, entre dans la chaîne de production ? Les œuvres ont été exposées à l'Artmann Gallery, à Gand.

Le projet a duré de 2004 à 2006, puis a fermé. Son successeur direct a été l'enquête documentaire de 2008 à Dafen, un retour pour examiner de l'extérieur le site de production qu'Artmann avait utilisé. Les deux projets encadrent la même question depuis deux directions opposées : Artmann utilisait Dafen sans l'examiner ; le documentaire l'examinait sans l'utiliser.

Galerie, atelier de production, bureau de tendances. Gand, 2004-2006.`,
  },

  "dafen-docu": {
    category: "Documentaire / Peinture",
    tagline: "Peintures à l'encre réalisées sur place, au village de Dafen, Shenzhen. Le documentaire comme médium. 2008.",
    description: "Le village de Dafen, à Shenzhen, produit la majorité des peintures à l'huile commerciales du monde. Leroy Brothers s'y sont rendus en 2008 pour documenter le village comme un système, en réalisant des peintures à l'encre sur place et en faisant du processus documentaire lui-même le médium.",
    exploreContent: `Le village de Dafen, à Shenzhen, en Chine, produit la majorité des peintures à l'huile commerciales du monde. Des milliers de peintres y travaillent à une échelle industrielle, copiant Van Gogh, Monet, Klimt et Rembrandt sur commande, selon un cahier des charges et à un prix donné. Les peintures sont indiscernables les unes des autres. C'est tout l'objet de l'opération.

Leroy Brothers se sont rendus à Dafen en 2008 pour documenter le village comme un système. L'œuvre qui en résulte est une série de peintures à l'encre réalisées sur place, le processus documentaire lui-même servant de médium. L'enquête n'a pas été menée de l'extérieur du système : elle a été menée de l'intérieur, avec ses propres matériaux et sa propre logique de travail.

Les questions que pose Dafen ne sont pas nouvelles, mais elles restent sans réponse. Si un peintre formé exécute une copie techniquement maîtrisée d'une œuvre reconnue, que manque-t-il exactement ? La réponse du marché est : le geste original, la main authentifiée, la chaîne de provenance. La réponse de Dafen, qui continue de produire à grande échelle pour un marché mondial, est que la demande pour cette réponse est plus faible que la demande pour la peinture.

Ce projet n'est pas accessoire dans la pratique. Artmann (2004-2006) avait déjà sous-traité la production matérielle à des peintres de Dafen tout en gardant la paternité conceptuelle en Belgique. Le documentaire sur Dafen est l'enquête sur le site qui avait rendu ce geste possible, un retour pour examiner l'infrastructure que la pratique avait déjà utilisée. Quinze ans plus tard, Arora Vale applique la même logique de production à l'IA : paramètres fixés par les artistes, exécution entièrement déléguée à un système extérieur, question de l'auteur laissée structurellement ouverte.

Encre sur papier. Village de Dafen, Shenzhen, Chine. 2008.`,
  },

  "axel-king": {
    category: "Art conceptuel",
    tagline: "Artiste fictif, jury réel. Présélectionné pour le New Technological Art Award, Fondation Liedts-Meesen, Gand, 2008.",
    description: "Axel King avait un nom, une biographie, une œuvre et un profil institutionnel. Il n'existait pas. Ses œuvres étaient produites par crowdsourcing et exécutées anonymement. En 2008, le projet a été présélectionné pour le premier New Technological Art Award de la Fondation Liedts-Meesen et montré à Update_2, Zebrastraat, Gand. La même année, Axel King a été sélectionné pour le Rodenbach Fonds Award.",
    operationalDescription: `Axel King avait un nom, une biographie, une œuvre et un profil institutionnel. Il n'existait pas. Les œuvres qui lui étaient attribuées étaient produites par crowdsourcing ouvert : des internautes envoyaient des images, des textes et des idées, transformés en compositions, puis exécutés physiquement par des assistants anonymes. En 2008, le projet a été présélectionné pour le premier New Technological Art Award de la Fondation Liedts-Meesen et montré à Update_2, Zebrastraat, Gand.

Projet actif de 2006 à 2009.`,
    exploreContent: `Axel King était un artiste. Il avait un nom, une biographie, une œuvre et un profil institutionnel. Il n'existait pas.

Les œuvres attribuées à Axel King étaient produites par crowdsourcing ouvert : des internautes envoyaient des images, des textes et des idées, transformés en compositions, puis exécutés physiquement par des assistants anonymes. Axel King ne dirigeait rien de tout cela. Il n'avait pas de mains. Les artistes qui avaient construit le système ne touchaient pas non plus l'œuvre. La chaîne de production allait de la contribution publique à l'algorithme, puis au travail anonyme, jusqu'à la peinture terminée, sans main d'auteur à aucune étape.

En 2008, le projet a été présélectionné pour le premier New Technological Art Award de la Fondation Liedts-Meesen et exposé à Update_2, Zebrastraat, Gand. La même année, Axel King a été sélectionné pour le Rodenbach Fonds Award. Un artiste fictif participait à un concours réel, devant un jury international réel.

La question que pose le projet est administrative avant d'être philosophique : qu'est-ce que le jury jugeait exactement ? Les contributions issues du crowdsourcing ? L'exécution anonyme ? Le système qui produisait le résultat ? Le nom inscrit sur le formulaire ? L'œuvre ne répond pas. Les archives de la fondation enregistrent la candidature sous le nom des artistes eux-mêmes, Leroy + Leroy.

Présélectionné, New Technological Art Award, Fondation Liedts-Meesen, Gand, 2008. Sélectionné, Rodenbach Fonds Award, 2008. Projet actif de 2006 à 2009.`,
    criticalWriting: [{ attribution: "Le texte suivant a été écrit par Tom De Mette, philosophe à la Faculté de psychologie et des sciences de l'éducation de la Vrije Universiteit Brussel, et publié dans le catalogue de Leroy Brothers, 2008." }],
  },

  "bd-rtst": {
    category: "Art des réseaux sociaux",
    tagline: "Plateforme sociale où les votes des utilisateurs déterminaient la production artistique et la récompense physique. 2010-2012.",
    description: "Une plateforme web construite par Leroy Brothers en 2010. Les utilisateurs inscrits envoyaient des photographies et de courts textes, votaient pour les contributions des autres et déterminaient, par un classement collectif, celles qui serviraient de base à des œuvres physiques. Les utilisateurs les mieux classés étaient invités aux expositions, transport et hébergement compris, et crédités comme coauteurs. Exposé : Art Beijing, 2010 ; acb Galeria, Budapest, 2012.",
    operationalDescription: `Une plateforme web construite par Leroy Brothers en 2010. Les utilisateurs inscrits envoyaient des photographies et de courts textes, votaient pour les contributions des autres et déterminaient, par un classement collectif, celles qui serviraient de base à des œuvres physiques. Les utilisateurs les mieux classés étaient invités aux expositions, transport et hébergement compris, et crédités comme coauteurs. Les artistes fixaient les paramètres du système et se retiraient de tout contrôle éditorial.

La plateforme mettait en œuvre la question vers laquelle le collectif avançait depuis les portraits MySpace : une œuvre peut-elle être produite sans l'intervention de l'artiste ? BDR-tist n'était pas une question rhétorique. C'était un test en état de marche.

Exposé : Art Beijing, 2010 ; Portraitures of Accidental Human Relationships, acb Galeria, Budapest, 2012.`,
    criticalWriting: [
      {
        attribution: "Le texte suivant a été écrit par Sári Stenczer, historienne de l'art, commissaire et critique, à l'occasion de l'exposition BDR-tist.",
        note: "La plateforme a été lancée en 2010 et exposée à Art Beijing la même année.",
      },
    ],
  },

  "symbiotic-cloud": {
    category: "Installation / Technologie",
    tagline: "Cerveau en marbre incrusté de dissipateurs thermiques et de puces. Produit en 2010. Exposé à Art Beijing, 2010.",
    description: "Un cerveau en marbre : la forme classique incrustée de dissipateurs thermiques, de puces électroniques et de dessins de circuits. Les composants fonctionnent. Produit en 2010. Exposé à Art Beijing, 2010.",
    exploreContent: `Un cerveau en marbre. La forme classique, dense, blanche, taillée, incrustée de dissipateurs thermiques, de puces électroniques et de dessins de circuits. Les composants sont fonctionnels, pas décoratifs. Les puces calculent. Les dissipateurs dissipent. Dans un matériau associé à la permanence et à l'Antiquité, le matériel de l'informatique distribuée tourne en direct.

La référence aux insectes dans le titre est structurelle, pas poétique. Les colonies de fourmis et les essaims d'abeilles fonctionnent sans commandement central : chaque nœud exécute des instructions locales, et le comportement collectif émerge de l'ensemble sans qu'aucun individu ne dirige le tout. Les puces incrustées dans le marbre suivent la même logique : des nœuds de données individuels qui contribuent à un réseau dont l'intelligence existe au niveau du système, pas du composant.

L'œuvre a été produite en 2010 et exposée à Art Beijing en 2010. À l'époque, l'expression « intelligence artificielle » n'avait aucune résonance dans la culture grand public. Le cloud computing était un terme d'infrastructure, pas un terme philosophique. La question que posait la sculpture, que se passe-t-il quand une intelligence collective des machines occupe le même registre formel que la pensée humaine, n'était pas encore une question que la culture avait formulée.

C'est aujourd'hui la question centrale de la culture.

L'œuvre n'a pas été mise à jour. Elle n'en a pas besoin.

Marbre, dissipateurs thermiques, puces électroniques, dessins de circuits. Produit en 2010. Exposé à Art Beijing, 2010.`,
  },

  "lernaean-strouthion": {
    category: "Sculpture",
    tagline: "Sculpture en bronze. Exposition universelle de Shanghai, Jing An Sculpture Park, 2010.",
    description: "Une chimère monumentale en bronze qui combine l'Hydre de Lerne et l'autruche (strouthion). Exposée à l'Exposition universelle de Shanghai, Jing An Sculpture Park, 2010, aux côtés d'œuvres des Gao Brothers, de Jan Fabre et de Wim Delvoye.",
    exploreContent: `Une sculpture monumentale en bronze. Le titre combine deux sources : l'Hydre de Lerne de la mythologie grecque, la créature à qui poussent deux têtes pour chaque tête coupée, un problème qui s'aggrave au lieu de se résoudre, et strouthion, l'autruche en grec, un animal dont le rapport à la visibilité fait l'objet de sa propre mythologie.

La forme qui en résulte est une chimère : un hybride qu'on ne peut rattacher ni à une origine unique, ni à une taxonomie unique, ni à une lecture unique. En 2010, l'année de l'exposition de l'œuvre, la question de ce qui constitue une identité cohérente en ligne, assemblée à partir de fragments, de plateformes, de personas et de données contradictoires, n'avait pas de réponse établie. Elle n'en a toujours pas.

Exposée à l'Exposition universelle de Shanghai, Jing An Sculpture Park, 2010, aux côtés d'œuvres des Gao Brothers, de Jan Fabre et de Wim Delvoye.

Bronze. Exposition universelle de Shanghai, Jing An Sculpture Park, 2010.`,
  },

  "celebrity-culture": {
    category: "Techniques mixtes / Installation",
    tagline: "Des sujets ordinaires, des masques de célébrités, des récits écrits sur Fiverr. 2012.",
    description: "Des photographies de personnes ordinaires portant des masques de célébrités en papier. Les textes qui les accompagnent ont été écrits par des rédacteurs anonymes recrutés sur Fiverr, sans accès aux images, comme des fictions parallèles. Deux récits contradictoires par photographie. Le projet date de 2012, trois ans avant que le mot « influenceur » n'entre dans le vocabulaire professionnel.",
    exploreContent: `La méthode de production était le concept. Des personnes ordinaires ont été photographiées portant des masques de célébrités découpés dans du papier, grossiers, sans finition, achetés plutôt que fabriqués. Des rédacteurs anonymes de Fiverr.com ont ensuite été chargés d'écrire des récits fictifs pour chaque photographie. Les rédacteurs ne recevaient aucun contexte : ni nom, ni lieu, ni information sur le sujet ou le projet. Ils inventaient des histoires pour des visages qu'ils ne pouvaient pas voir, masqués par des identités qu'on ne leur avait pas dit d'ignorer.

Chaque photographie était présentée avec deux récits contradictoires, tous deux fictifs, tous deux plausibles, aucun ne faisant autorité. Le sujet de l'œuvre n'est pas la personne sur la photographie. C'est la facilité avec laquelle un récit s'attache à un masque.

L'œuvre date de 2012. À ce moment-là, le mot « influenceur » n'avait aucun sens professionnel. L'infrastructure qui soutient aujourd'hui la construction de marques personnelles, les anneaux lumineux, les stratégies de contenu, l'amplification algorithmique de l'identité jouée, n'existait pas encore comme industrie. Ce qui existait, c'était la logique sous-jacente : un masque attire plus l'attention qu'un visage, une histoire suscite plus de croyance qu'un fait, et les deux peuvent être produits à grande échelle sans la participation de la personne qu'ils décrivent.

Le recours à Fiverr n'était pas une mesure d'économie. C'était une déclaration structurelle sur l'économie du travail narratif. Les rédacteurs étaient payés une petite somme pour produire les identités fictives qui complétaient l'œuvre. Leurs noms n'apparaissent pas. Leur paternité est aussi anonyme que les visages des sujets sont masqués. La question de savoir qui a fait cette œuvre a quatre réponses possibles : les artistes, les sujets, les rédacteurs et la plateforme qui les a mis en relation. L'œuvre ne tranche pas.

Installation, techniques mixtes. 2012.`,
  },

  "the-kiss": {
    category: "Photographie / Sculpture sociale",
    tagline: "Un socle en marbre. Les visiteurs deviennent l'œuvre. Les réseaux sociaux comme archive permanente. Depuis 2013.",
    description: "Un socle en marbre. Les visiteurs y montent et échangent un geste d'affection avec une autre personne, photographient le moment et le publient avec #lbthekiss. La photographie est l'œuvre achevée ; l'archive des réseaux sociaux est la collection permanente. En cours depuis 2013.",
    exploreContent: `Un socle en marbre. Les visiteurs sont invités à y monter et à échanger un geste d'affection avec une autre personne. Ils photographient le moment et le publient avec #lbthekiss.

Le socle est l'élément opérant. Dans l'histoire institutionnelle de l'exposition, le socle est le dispositif qui désigne ce qu'il porte comme de l'art. Il n'est pas décoratif : c'est une déclaration. Y placer une personne lui transfère cette désignation. Le visiteur n'interagit pas avec l'œuvre. Il le devient.

La photographie publiée sur Instagram ou Facebook n'est pas une documentation. C'est l'œuvre sous sa forme achevée. L'archive des réseaux sociaux, distribuée, entretenue par les utilisateurs, hors de tout contrôle institutionnel, devient la collection permanente. En 2026, cette collection contient chaque geste d'affection échangé sur le socle depuis 2013, conservé sur des serveurs que les artistes ne possèdent pas, entretenu par des plateformes qu'ils n'ont pas construites, accessible à tous sans billet d'entrée.

L'œuvre soulève une question à laquelle elle ne répond pas : entre l'artiste qui a posé le socle et la personne qui y est montée, qui a fait l'œuvre ?

Socle en marbre. En cours depuis 2013.`,
  },

  "successful-artist": {
    category: "Installation / Publication",
    tagline: "26 dessins au crayon. Édition en livre. Art Labor Gallery, Shanghai, 2011. A précédé directement NFT Collection: A to Z (2023).",
    description: "Un livre et une installation en galerie produits simultanément. Le format du livre de développement personnel appliqué aux règles non écrites du marché de l'art. Vingt-six chapitres de A à Z, avec des dessins au crayon. Art Labor Gallery, Shanghai, 2011. Salué par Wim Delvoye.",
    exploreContent: `Un livre et une installation en galerie produits simultanément. La publication est structurée comme un guide de développement personnel, le format qui sert à vendre l'épanouissement, la stratégie d'entreprise et l'optimisation de soi, appliqué aux règles non écrites du marché de l'art contemporain. Vingt-six chapitres, de A à Z, chacun accompagné d'un dessin au crayon. Les conseils sont réels. Le cadre est la critique.

L'installation à l'Art Labor Gallery de Shanghai présentait les 26 dessins aux murs, autour d'une palette de livres. Les visiteurs pouvaient en emporter un exemplaire. La palette était l'édition. La quantité n'était limitée ni par la rareté ni par le prix, mais par la logique d'un entrepôt : l'art comme stock, distribué sans cérémonie.

Le livre ne fait pas la satire du monde de l'art depuis l'extérieur. Il opère de l'intérieur, en utilisant la logique même du genre, la promesse d'un système, l'illusion d'une formule, le confort de l'ordre alphabétique, pour exposer l'écart entre la manière dont le succès artistique est expliqué publiquement et la manière dont il est réellement obtenu. Cet écart est le sujet.

Wim Delvoye, après avoir lu la publication, a déclaré qu'il aurait aimé qu'un tel guide existe pendant ses propres années de formation. Il n'a pas nuancé sa déclaration.

26 dessins au crayon. Édition en livre. Art Labor Gallery, Shanghai, 2011. A précédé directement NFT Collection: A to Z (2023), qui appliquait la même structure alphabétique au marché de la blockchain.`,
  },

  "art-money": {
    category: "Sculpture / Installation",
    tagline: "Trois sculptures sur des archétypes économiques. Après 2008.",
    description: "Trois sculptures réalisées en 2012, quatre ans après la crise financière de 2008. The Saver (l'écureuil), The Golddigger (la taupe aveugle) et Elfi (la tirelire brisée) : des archétypes à la La Fontaine qui décrivent l'accumulation, la spéculation et l'effondrement.",
    exploreContent: `Trois sculptures réalisées en 2012, quatre ans après que la crise financière de 2008 avait rendu visible l'architecture des comportements économiques.

Chaque œuvre prend la forme d'un animal tiré de la tradition de la fable, plus précisément de La Fontaine, dont l'économie morale correspond nettement aux archétypes financiers. Les trois figures sont : The Saver, un écureuil qui amasse des pièces d'or ; The Golddigger, une taupe aveugle qui court après la richesse sans voir ce qui l'attend ; et Elfi, une tirelire brisée, le pauvre petit cochon riche, ouvert, vidé de son contenu.

Les animaux ne sont pas des métaphores au sens décoratif. Ce sont des modèles de comportement précis. L'écureuil accumule contre les pertes futures. La taupe avance sans information. Le cochon était plein et il est maintenant vide. Ensemble, ils décrivent un cycle complet : accumulation, spéculation, effondrement. Le cycle même dans lequel les œuvres ont été faites.

Le second sujet de l'installation est la relation entre l'art et les systèmes financiers qui le financent, l'évaluent et le font circuler. Le titre le dit directement et sans ironie. L'art pour l'argent. L'argent pour l'art. L'échange va dans les deux sens et aucun des deux n'est propre. L'œuvre ne propose pas d'alternative à cette condition. Elle la nomme.

Trois sculptures. 2012.`,
  },

  "witness-your-world": {
    category: "Art participatif",
    tagline: "Plateforme participative produisant des œuvres collectives à partir des contributions des utilisateurs, toutes les 100 heures. Exposée à l'international de 2012 à 2019.",
    description: "Une plateforme participative qui produisait une nouvelle œuvre collective toutes les 100 heures à partir d'images et de textes envoyés par les utilisateurs. L'algorithme déterminait la composition ; la foule déterminait le contenu ; les artistes déterminaient les paramètres. Exposée à Saint-Pétersbourg, Vladivostok, Moscou, Milan, Anvers et Bruxelles. Active de 2012 à 2019.",
    operationalDescription: `Une plateforme participative qui produisait une nouvelle œuvre collective toutes les 100 heures à partir d'images et de textes envoyés par les utilisateurs. Les utilisateurs envoyaient des images et de courts textes ; un algorithme traitait les contributions et réunissait les plus votées en une seule œuvre collective. Toutes les 100 heures, l'œuvre était remplacée par une nouvelle. Les artistes fixaient les paramètres et se retiraient.

Exposée à l'international de 2012 à 2019 : Saint-Pétersbourg, Vladivostok, Moscou, Milan, Anvers, Bruxelles. La plateforme est fermée. L'archive demeure.`,
    exploreContent: `La plateforme fonctionnait ainsi. Les utilisateurs envoyaient des images et de courts textes par une interface publique. Un algorithme traitait toutes les contributions et réunissait les plus votées en une seule œuvre collective. Toutes les 100 heures, l'œuvre était remplacée par une nouvelle, générée à partir du cycle de contributions suivant. Aucun jugement éditorial n'intervenait entre le vote des utilisateurs et le résultat final. Les artistes fixaient les paramètres et se retiraient.

L'intervalle de 100 heures était structurel, pas arbitraire. Les réseaux sociaux se rafraîchissent en continu : le fil n'a pas d'unité de temps naturelle, pas de moment d'achèvement, pas d'œuvre dont on puisse dire qu'elle est terminée. Le cycle de 100 heures imposait un cadre : voici l'œuvre qui a existé entre ces deux points. Elle ne sera pas révisée. La suivante sera différente et prendra fin elle aussi.

Ce que la plateforme produisait n'était pas le relevé de ce qui était beau ou important. C'était le relevé de ce qu'un public autosélectionné avait choisi d'envoyer, puis choisi de mettre en avant. Les œuvres qui en résultent sont des documents de la préférence collective à un moment précis, plus proches d'un sondage que d'un art sélectionné par un commissaire, et c'est précisément le propos. L'algorithme n'interprétait pas. Il comptait.

Le projet a été exposé pour la première fois en 2013 et a enchaîné des cycles internationaux jusqu'en 2019 : Saint-Pétersbourg, Vladivostok, Moscou, Milan, Anvers, Bruxelles. Chaque lieu a produit un ensemble d'œuvres distinct, tiré de son propre réservoir de contributions. Le même système, des entrées différentes, des résultats différents. Les différences entre les villes font partie des données.

La plateforme est fermée. L'archive demeure.

Première exposition en 2013. Active jusqu'en 2019. Six villes.`,
    criticalWriting: [
      { attribution: "Le texte suivant a été écrit par Pieter Jan Valgaeren, professeur-chercheur à l'Université Érasme de Rotterdam et directeur artistique de la Stadstriënnale Hasselt-Genk, et publié dans la monographie de Leroy Brothers (Triptycal Projects, 2019)." },
      { attribution: "Le texte suivant a été écrit par Marco Bazzini, historien de l'art, critique pour Artribune et président de l'ISIA Firenze (2016-2019), et publié dans le catalogue de Leroy Brothers, 2015." },
    ],
    videoNotes: { xxudgqngSqg: "MMOMA, Musée d'art moderne de Moscou, 2013" },
  },

  "gif-it-to-me": {
    category: "Art numérique / Génératif",
    tagline: "Génération automatique de GIF à partir du flux de données de Witness Your World. 2021.",
    description: "Une extension automatisée de la plateforme Witness Your World, qui générait des GIF saisissant le mode dominant de la communication numérique de l'époque. En 2021, le GIF était passé d'un simple format d'animation à un raccourci émotionnel universel : des sentiments complexes compressés en fragments en boucle, faits pour être partagés.",
    extendedDescription: "À cette période, le GIF est devenu la langue commune du discours en ligne, remplaçant l'expression nuancée par des réactions préemballées. Ce projet examinait comment le défilement sans fin des GIF de réaction reflétait une société qui communique de plus en plus par des gestes empruntés plutôt que par une pensée propre. Le processus de génération automatique reflétait la curation algorithmique qui façonne le vocabulaire émotionnel des utilisateurs, et posait la question : choisissons-nous nos réactions, ou les sélectionnons-nous simplement dans un menu limité de réponses autorisées ?",
    exploreContent: `Witness Your World a fonctionné de 2012 à 2019. Quand la plateforme a clos son cycle d'expositions, le flux de données qu'elle avait généré, des milliers d'images, de textes et de fragments émotionnels envoyés par les utilisateurs, est resté comme un résidu opérationnel.

GIF it to me est ce qui a été construit à partir de ce résidu. Un algorithme traite les données archivées de Witness Your World et génère des GIF en continu, automatiquement. Aucune décision éditoriale n'est prise. La machine détermine le résultat. L'œuvre tourne sans intervention.

Le format a été choisi parce qu'il est diagnostique. En 2021, le GIF était devenu l'unité dominante de la communication émotionnelle en ligne, non parce que les utilisateurs l'avaient librement choisi, mais parce que les plateformes avaient systématiquement réduit les réponses possibles à une bibliothèque présélectionnée de fragments en boucle. Les utilisateurs n'expriment plus leurs réactions ; ils choisissent dans un menu de performances standardisées. Nous ne rions pas. Nous envoyons une animation en boucle de quelqu'un d'autre en train de rire. La distinction compte.

C'est ce que le projet appelle le karaoké émotionnel : mimer des états intérieurs par des gestes empruntés, parce que l'interface a rendu l'expression plus lente que la sélection.

Le format en boucle aggrave les choses. Un GIF n'a ni début ni fin. C'est un moment en récurrence permanente : pas de développement, pas de résolution, pas de sortie. Appliqué à la communication, c'est l'équivalent structurel du défilement sans fin, du cycle d'information récursif, du fil de réponses qui n'aboutit à aucune conclusion. Le projet n'illustre pas cette condition. Il tourne sur le même mécanisme.

L'automatisation est le propos. L'algorithme qui génère des GIF à partir d'un flux de données issu du crowdsourcing reproduit exactement les systèmes qui gouvernent les fils des réseaux sociaux : implacables, indifférents au sens, optimisés pour la circulation. La question que l'œuvre laisse ouverte est de savoir si la différence entre GIF it to me et un véritable réseau social est une différence de nature ou de contexte.

2021. Automatisé. En cours.`,
  },

  "arora-vale": {
    category: "IA / Art cinétique / Installation",
    tagline: "Une artiste fictive entièrement générée par des systèmes d'IA. Exposée en 2024.",
    description: "Une artiste fictive construite entièrement par des systèmes d'IA. Le personnage, la biographie et l'œuvre ont été générés par une longue interaction avec ChatGPT et Midjourney. La question que pose le projet n'est pas de savoir si l'IA peut faire de l'art, mais ce que signifie être l'auteur quand l'artiste est une suite de prompts. Lancé en 2023. Exposé à Toile Blanche Contemporary, Saint-Paul de Vence, 2024.",
    exploreContent: `En 2023, Leroy Brothers ont construit une artiste fictive nommée Arora Vale avec ChatGPT et Midjourney. La construction était totale : biographie, position esthétique, œuvre, historique d'expositions, tout a été généré par de longues suites de prompts plutôt que par une expérience vécue. Arora Vale n'a ni corps, ni atelier, ni parcours. Le personnage existe uniquement comme résultat.

La première exposition au nom d'Arora Vale a eu lieu à Toile Blanche Contemporary, Saint-Paul de Vence, en 2024, dans le cadre de la Digital Convergence Exhibition. Les œuvres montrées étaient de grandes images générées par IA, des formes de ballons aux couleurs saturées, présentées comme l'œuvre d'une artiste dotée d'une sensibilité visuelle propre et de préoccupations environnementales. Les visiteurs découvraient l'œuvre avant de découvrir la révélation. L'ordre était délibéré.

Le projet ne soutient pas que l'IA est créative. Il ne soutient pas non plus le contraire. Il met en scène une situation : une œuvre qui existe, qui a été exposée, à laquelle un nom est attaché, et qui a été produite sans qu'une main humaine trace le moindre trait. La question de l'auteur que pose l'œuvre n'est pas philosophique dans l'abstrait : elle est administrative. Quand une galerie accepte une proposition, qu'accepte-t-elle exactement ? Quand un collectionneur acquiert une œuvre, sur quoi acquiert-il des droits ? Quand un critique commente l'exposition, qui est le sujet de la critique ?

Arora Vale a été lancée au début de 2023, dans les mois qui ont immédiatement suivi la sortie publique de ChatGPT et avant que l'IA générative ne soit formellement prise en compte dans la politique d'acquisition d'une grande institution. Ce calendrier fait partie du matériau de l'œuvre. L'absence de cadre institutionnel pour ce que représente Arora Vale n'est pas un vide que le projet cherche à combler : c'est la condition que le projet documente.

Le personnage n'est pas retiré. Son statut reste ouvert.

Exposée : Toile Blanche Contemporary, Saint-Paul de Vence, 2024.`,
  },

  "nft-collection": {
    category: "NFT / Art numérique",
    tagline: "Un alphabet en série de NFT. Contre-spéculatif. Produit après l'effondrement du marché, 2023.",
    description: "Le prolongement du guide de l'artiste à succès dans l'univers de la blockchain. Cette collection de NFT applique le regard critique de Leroy Brothers au monde naissant de la propriété de l'art numérique, en examinant comment la blockchain à la fois démocratise et marchandise la création artistique, tout en créant de nouvelles formes de spéculation et de construction de la valeur.",
    exploreContent: `Le marché des NFT a culminé en 2021 et s'est effondré au cours de 2022. En 2023, il avait été largement abandonné par les artistes qui y étaient entrés par opportunisme, laissant derrière lui un relevé de comportements spéculatifs et d'embarras institutionnel.

Leroy Brothers y sont entrés en 2023.

L'œuvre est une collection de NFT de 26 lettres, de A à Z, chacune émise comme un objet de collection distinct. La décision de production est l'énoncé conceptuel. L'alphabet est la structure la plus distribuée, la plus universelle et la moins appropriable de la culture humaine. Chaque mot écrit dans chaque langue utilisant l'alphabet latin en dépend également. Aucune lettre n'est plus rare qu'une autre. Les 26 existent en quantités identiques : un exemplaire de chaque.

La collection rend chaque lettre individuellement possédable, individuellement tarifée et individuellement échangeable. Le marché est ensuite invité à déterminer quelles lettres valent plus que d'autres. Qu'il réponde à cette question ou qu'il l'ignore entièrement, la réponse est l'œuvre.

Le projet se rattache directement à How To Be A Successful Contemporary Artist From A to Z (2011), qui utilisait la même structure alphabétique pour disséquer les règles non écrites du marché de l'art. Douze ans plus tard, l'alphabet entre lui-même sur le marché, non comme une critique venue de l'extérieur, mais comme un participant du système qu'il examine.

En cours. Depuis 2023.`,
  },
};

export default projects;
