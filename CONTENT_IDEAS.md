<!--
Ordre revu le 2026-09-29 pour la fin d'année. La routine prend la première ligne « - [ ] » :
1. saison d'octobre à décembre (froid, jours courts, cadeaux ; le Black Friday est déjà publié) ;
2. pc-gaming, la catégorie la plus maigre (2 articles publiés) ;
3. dépannage (questions « ça ne marche pas » très cherchées) ;
4. le reste, dans l'ordre d'origine.
Les idées cochées sont archivées dans CONTENT_IDEAS-fait.md.
Rappel (voir CONTENT_PLAYBOOK.md, « Liens entrants ») : chaque nouvel article reçoit un lien
depuis au moins 2 articles existants pertinents (phrase naturelle) ; vérifier avant de committer
qu'il n'est pas orphelin.
-->
# Backlog de sujets d'articles

La routine quotidienne prend la première idée non cochée, écrit l'article en
brouillon, puis coche l'idée. Ajoute librement de nouvelles idées en bas.
Format : `- [ ] Sujet : angle ; catégorie : <catégorie>`.

> **Consignes techniques pour la routine (22/10/2026, économie de tokens)**
> - Unsplash : appelle search_photos avec `per_page: 4` (les réponses à 8 photos sont très longues). Une seconde recherche seulement si aucune des 4 ne montre le sujet.
> - Légifrance, economie.gouv.fr (DGCCRF), EUR-Lex, dyson.fr, miele.fr et certains sites de fabricants renvoient 403 ou une page vide à WebFetch : un seul essai par URL, puis `curl -sL -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/141.0" <url>` ; si ça échoue encore, prends une autre source (service-public.gouv.fr, notice PDF du fabricant) au lieu de réessayer.
> - Ne relis pas un fichier déjà lu et ne relance pas une recherche déjà faite.

## 🎯 En tête : imprimantes et périphériques par marque (01/12/2026)

Les comparatifs (setup gaming, config PC, hub, caisson) ont chuté après la mise à jour Google de novembre ; le dépannage tient (imprimante sans ordinateur, imprimer avec une seule cartouche). Sources : support officiel de la marque (Epson, Canon, HP, Brother, Logitech, Microsoft). Ne jamais conseiller de logiciel de réinitialisation non officiel.

- [x] Imprimante hors ligne sous Windows 11 : que faire : file d'attente, pilote, réseau ; requête « imprimante hors ligne windows 11 » ; catégorie : peripheriques (conseil)
- [x] Imprimante qui ne se connecte pas au wifi : les vérifications par marque ; requête « imprimante ne se connecte pas au wifi » ; catégorie : peripheriques (conseil)
- [x] Epson : voyant encre qui clignote avec une cartouche neuve ; requête « epson voyant encre clignote cartouche neuve » ; catégorie : peripheriques (conseil)
- [x] Epson : tampon encreur en fin de vie, ce que ça veut dire ; requête « epson tampon encreur fin de vie » ; catégorie : peripheriques (conseil)
- [ ] Canon erreur 5B00 : absorbeur d'encre plein, que faire ; requête « canon erreur 5b00 » ; catégorie : peripheriques (conseil)
- [ ] Brother demande de remplacer le toner alors qu'il est neuf ; requête « brother remplacer toner alors que neuf » ; catégorie : peripheriques (conseil)
- [ ] Imprimante qui ne prend plus le papier : rouleaux, format, bac ; requête « imprimante ne prend plus le papier » ; catégorie : peripheriques (conseil)
- [ ] Imprimante qui imprime des pages blanches ; requête « imprimante imprime des pages blanches » ; catégorie : peripheriques (conseil)
- [ ] HP : voyant wifi qui clignote sur l'imprimante ; requête « voyant wifi imprimante hp clignote » ; catégorie : peripheriques (conseil)
- [ ] Imprimante à cartouches ou à réservoirs (EcoTank, MegaTank) : le vrai coût ; requête « imprimante cartouche ou réservoir » ; catégorie : peripheriques
- [ ] Souris sans fil qui ne fonctionne plus sous Windows 11 ; requête « souris sans fil ne fonctionne plus windows 11 » ; catégorie : peripheriques (conseil)
- [ ] Clavier sans fil qui ne se connecte pas (Logitech Unifying, Bolt, Bluetooth) ; requête « clavier sans fil ne se connecte pas » ; catégorie : peripheriques (conseil)
- [ ] Souris Bluetooth qui se déconnecte sans arrêt ; requête « souris bluetooth se déconnecte » ; catégorie : peripheriques (conseil)
- [ ] Distance idéale entre l'écran et les yeux ; requête « distance écran pc » ; lien vers le calculateur de taille d'écran ; catégorie : audio-visio (conseil)

## Audit SEO : sujets précis à forte demande (31/12/2026)

Questions relevées dans les suggestions Google, absentes du site et du reste de cette liste.

- [ ] PC qui chauffe et s'éteint tout seul : le diagnostic : poussière, ventilateurs, pâte thermique, températures à relever ; requêtes « pc qui chauffe et s'éteint », « pc qui chauffe en jeu », « comment refroidir un pc qui chauffe » ; slug : pc-chauffe-s-eteint-tout-seul ; catégorie : pc-gaming
- [ ] Ventilateur de PC bruyant au démarrage : causes et solutions : poussière, courbe de ventilation, roulement usé ; requêtes « ventilateur pc bruyant », « ventilateur pc bruyant au démarrage » ; slug : ventilateur-pc-bruyant-demarrage ; catégorie : pc-gaming
- [ ] Écran PC en noir et blanc ou jaune : réglages et pannes : filtres de couleur Windows, éclairage nocturne, câble ; requêtes « pourquoi mon écran pc est en noir et blanc », « pourquoi mon écran pc est jaune » ; slug : ecran-pc-noir-et-blanc-ou-jaune ; catégorie : peripheriques
- [ ] Écran PC qui scintille sous Windows 11 : taux de rafraîchissement, pilote graphique, câble ; requêtes « écran qui scintille windows 11 », « écran qui scintille pc » ; lier ecran-pc-noir-par-intermittence ; slug : ecran-pc-scintille-windows-11 ; catégorie : peripheriques
- [ ] Chaise de bureau qui grince : trouver et faire taire le bruit : vis, mécanisme, vérin, graissage ; requêtes « pourquoi ma chaise de bureau grince », « comment réparer chaise de bureau » ; slug : chaise-bureau-grince ; catégorie : mobilier
- [ ] Mal au coude à cause de la souris : réglages du poste : hauteur des accoudoirs, position de la souris, pauses ; requêtes « mal au coude souris ordinateur », « mal au poignet droit souris » ; slug : mal-coude-souris-ordinateur ; catégorie : mobilier

## 🎯 Ensuite : direction « SOS poste de travail » (étude de marché du 31/10/2026)

Dépannage périphériques, écran, USB, audio et visio : articles conseil courts, sans produit ou avec un lien Amazon léger vers le remplacement. Chaque fiche dépannage est liée à 2 fiches sœurs et au comparatif de remplacement. Idées produit génériques (chargeur à induction, enceinte PC, support casque) écartées en bas du fichier.

- [x] SOS poste de travail : le guide de dépannage du bureau : page pilier classée par appareil (souris et clavier, écran, USB et connectique, audio et visio, imprimante), avec le symptôme, le premier réflexe et le lien vers la fiche ; relier souris-qui-bouge-toute-seule, pave-numerique-ne-fonctionne-plus, clavier-pc-portable-ne-fonctionne-plus, port-usb-c-ne-fonctionne-plus, hub-usb-c-station-accueil, deuxieme-ecran-non-detecte-hdmi, ecran-pc-ne-s-allume-pas-demarrage, ecran-pc-noir-par-intermittence, webcam-ne-fonctionne-pas-windows-11, micro-trop-faible-windows-11, imprimante-sans-ordinateur, imprimer-avec-une-seule-cartouche ; chaque nouvelle fiche dépannage y renvoie ; lien depuis l'accueil et le menu à ajouter ensuite à la main ; catégorie : peripheriques (sans produit)
- [x] Station d'accueil qui ne détecte pas l'écran : que faire : câble et port (DP Alt Mode, Thunderbolt), pilotes, limite d'écrans des Mac M1 et M2 ; requête « station d'accueil ne détecte pas l'écran » ; lien vers hub USB-C ou station d'accueil ; catégorie : peripheriques (conseil, sans produit)
- [ ] Souris qui double-clique toute seule : causes et solutions : usure du micro-switch, réglages Windows, piles, garantie ; requête « souris qui double-clique toute seule » ; liens vers souris silencieuse et souris ergonomique ; catégorie : peripheriques (conseil)
- [ ] Casque Bluetooth : son dégradé en visio, la solution : profil HFP contre A2DP, pourquoi le son baisse quand le micro s'active, dongle ou micro séparé ; requête « casque bluetooth son mauvais teams » ; liens vers casque filaire vs sans fil et micro USB ; catégorie : audio-visio (conseil)
- [ ] Casque micro qui ne fonctionne pas sur PC : les réglages à vérifier (prise jack combinée, confidentialité Windows, périphérique par défaut, USB ou Bluetooth) : requête « casque micro ne fonctionne pas sur pc » ; catégorie : audio-visio (conseil, lien Amazon léger)
- [ ] Double écran avec un ordinateur portable : écran portable USB-C, extension clipsable ou moniteur, et comment passer d'un écran à l'autre : requêtes « double écran pour ordinateur portable », « double écran faire passer de l'un à l'autre » ; catégorie : peripheriques (guide et comparatif)
- [ ] Certaines touches du clavier ne fonctionnent plus : que vérifier : requête « certaines touches du clavier ne fonctionnent plus » ; touches filtres et verrouillages Windows, disposition du clavier, pilote, nettoyage, clavier de portable ou externe ; ne pas doublonner clavier-pc-portable-ne-fonctionne-plus ni pave-numerique-ne-fonctionne-plus, les lier ; catégorie : peripheriques (sans produit)
- [ ] Chaise de bureau qui descend toute seule ou ne remonte plus : vérin, levier, que faire et comment changer le vérin : requêtes « chaise de bureau qui descend toute seule », « chaise de bureau ne remonte plus » ; catégorie : mobilier (conseil, lien de recherche vérin)
- [ ] Webcam qui s'allume toute seule : trouver l'application en cause et écarter un piratage (Windows, Mac) : requête « pourquoi ma webcam s'allume toute seule » ; catégorie : audio-visio (conseil, sans produit)

## Requêtes Google peu couvertes (21/10)


## Requêtes Google peu couvertes (15/10)

Requêtes tirées des suggestions Google du 15/10/2026, absentes des articles publiés et du backlog, avec une page 1 Google faible ou moyenne (forums, pages étrangères ou génériques). Garde la requête principale dans le titre, la description et un titre ##.


## Priorité SEO (Search Console du 14/10/2026)

- [-] Speakerphone USB en télétravail : utile ou gadget ? : réunions à plusieurs, Jabra Speak2, Poly Sync, Anker PowerConf ; requêtes « speakerphone usb », « micro usb visioconférence » ; lien depuis le micro USB ; catégorie : audio-visio
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->

## Saison hiver et fêtes : à publier d'octobre à décembre

- [-] Lampe à pince pour bureau : gagner de la place ; catégorie : mobilier
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Filtre anti-lumière bleue pour écran : réduire la fatigue visuelle en soirée ; catégorie : audio-visio
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Comment réduire les reflets sur son écran : dalle mate, éclairage, orientation ; catégorie : audio-visio
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->

## PC gaming : renforcer la catégorie la plus maigre

- [-] PC gaming à 800 € : quelle configuration : composants, priorités et limites à ce budget ; catégorie : pc-gaming
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Écran 144 Hz ou 240 Hz : ce qui change vraiment : fluidité perçue, carte graphique nécessaire, jeux concernés ; catégorie : pc-gaming
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Onduleur pour PC gaming ou télétravail : utile ou pas : protéger son matériel et son travail ; catégorie : pc-gaming
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Combien de temps garder son PC gaming avant de le renouveler : durée de vie, upgrades, signes d'usure ; catégorie : pc-gaming
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->

## Dépannage : questions « ça ne marche pas »

- [ ] Souris sans fil : faut-il l'éteindre ? Veille automatique, autonomie réelle, piles ou batterie : requête « souris sans fil faut il l'éteindre » ; catégorie : peripheriques (conseil, sans produit)

## 🎁 Saison, priorité : à publier avant mi-octobre (indexés pour Noël / Black Friday)

## 🎯 Priorité : questions souvent cherchées et peu couvertes (recherche de mots-clés du 26/09/2026)

Requêtes réelles tirées des suggestions Google, avec peu de pages qui y répondent vraiment. Vérifié le 26/09/2026 : aucun article publié ne les traite déjà. Garde la requête principale dans le titre, la description et un titre ##.

- [-] Fauteuil de bureau ergonomique sans roulettes : les assises fixes qui soulagent le dos : requête « fauteuil de bureau ergonomique mal de dos sans roulettes » ; catégorie : mobilier (comparatif)
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Bureau pour ordinateur et imprimante : les modèles avec tablette et rangement : requête « bureau pour ordinateur et imprimante » ; catégorie : mobilier (comparatif)
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->

## Mobilier & Confort


## Périphériques


## Audio & Visio

- [-] Bras articulé pour microphone : libérer le bureau et bien placer le micro ; catégorie : audio-visio
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Support / trépied pour webcam externe : cadrer correctement en visio ; catégorie : audio-visio
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Casque à conduction osseuse pour le bureau : garder une oreille sur son environnement ; catégorie : audio-visio
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Webcam 2K : le bon compromis entre 1080p et 4K ; catégorie : audio-visio
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->

## Divers / transversal

- [-] Multiprise parasurtenseur pour setup : protéger écran et ordinateur ; catégorie : mobilier
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Chargeur USB-C multiport de bureau : recharger tous ses appareils d'un coup ; catégorie : peripheriques
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Onduleur (UPS) pour le télétravail : ne rien perdre en cas de coupure ; catégorie : peripheriques
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Kit de nettoyage écran et clavier : entretenir son matériel sans l'abîmer ; catégorie : mobilier
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->

## Conseils (sans produit, secours si captcha Amazon bloque l'article du jour)

Utilisée quand `check-product.sh` renvoie `CAPTCHA=1` avant qu'un produit soit
validé : au lieu d'abandonner la rédaction du jour, on publie un article de
conseil sans bloc `products:`, insensible au captcha. Format identique, sans
tag catégorie imposé (choisir mobilier/peripheriques/audio-visio selon le sujet).

- [ ] Pourquoi tu as mal aux cervicales en télétravail (et comment corriger sans acheter) ; catégorie : mobilier (sans produit)
- [ ] Organiser son bureau pour réduire la fatigue visuelle ; catégorie : peripheriques (sans produit)
- [ ] Le syndrome du canal carpien au bureau : signes et prévention ; catégorie : peripheriques (sans produit)
- [ ] Bien préparer sa visio (son, lumière, cadrage) sans acheter de matériel ; catégorie : audio-visio (sans produit)

## Ajouts (réserve)

- [-] Panneau acoustique de bureau : réduire l'écho en visio ; catégorie : mobilier
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Rehausseur d'écran avec rangement ; catégorie : mobilier
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Clavier sans fil compact pour voyage ; catégorie : peripheriques
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Souris de voyage fine et silencieuse ; catégorie : peripheriques
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Webcam 4K avec cadrage automatique ; catégorie : audio-visio
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Casque sans fil longue autonomie pour le bureau ; catégorie : audio-visio
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->

## 🔎 Longue traîne (audit SEO du 22/09/2026)

- [-] Quel bureau pour un petit studio ou une chambre d'étudiant : compact, pliant, escamotable : les bons formats ; catégorie : mobilier
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->
- [-] Quelle chaise de bureau pour un grand gabarit ou une forte charge : charge admise, largeur d'assise, réglages ; catégorie : mobilier
 <!-- gelé 01/12 : guide d’achat générique, priorité au dépannage -->

## Écartés le 31/10/2026 (étude de marché)

Gardés pour mémoire, la routine les ignore (case `- [-]`).

- [-] Chargeur à induction de bureau ; catégorie : peripheriques <!-- écarté 31/10 : produit générique face à Amazon et aux médias -->
- [-] Enceinte PC compacte pour le télétravail ; catégorie : audio-visio <!-- écarté 31/10 : produit générique face à Amazon et aux médias -->
- [-] Support / stand pour casque audio ; catégorie : audio-visio <!-- écarté 31/10 : produit générique face à Amazon et aux médias -->
