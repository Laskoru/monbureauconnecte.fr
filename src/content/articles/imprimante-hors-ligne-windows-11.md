---
title: "Imprimante hors ligne Windows 11 : que faire ?"
description: "Ton imprimante hors ligne Windows 11 ? File d'attente, imprimante par défaut, spouleur et pilote : la méthode dans l'ordre pour la remettre en ligne."
pubDate: 2026-12-03
updatedDate: 2026-12-03
author: "Hugo B."
pinHook: "Imprimante *hors ligne* sous Windows 11 ?"
pinSub: "File d'attente, spouleur, pilote : dans l'ordre, sans tout réinstaller."
keywords: ["imprimante hors ligne windows 11", "comment remettre une imprimante en ligne", "imprimante indique hors ligne mais elle est allumée", "redémarrer le spouleur d'impression"]
category: "peripheriques"
coverImage: "https://images.unsplash.com/photo-1765110278462-718471787c4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8aG9tZSUyMG9mZmljZSUyMHByaW50ZXIlMjBkZXNrfGVufDB8fHx8MTc5NjI3NDg2NHwy&ixlib=rb-4.1.0&q=80&w=1080"
coverAlt: "Petite imprimante blanche posée sur un rebord de fenêtre, à côté d'une machine à expresso"
draft: false
faq:
  - question: "Pourquoi mon imprimante indique-t-elle hors ligne alors qu'elle est allumée et connectée ?"
    answer: "Le plus souvent, Windows gère seul l'imprimante par défaut et bascule sur un pilote ou un port qui ne répond plus. Microsoft conseille de désactiver l'option « Laisser Windows gérer mon imprimante par défaut » dans Imprimantes et scanners, puis de fixer toi-même la bonne imprimante comme imprimante par défaut."
  - question: "Le dépanneur automatique de Windows 11 suffit-il à régler le problème ?"
    answer: "Il règle une partie des cas, mais pas tous : Microsoft le présente comme la première étape à tenter, pas comme une solution garantie. S'il ne trouve rien, il faut passer aux vérifications manuelles (file d'attente, spouleur, pilote)."
  - question: "Faut-il redémarrer l'ordinateur après avoir réinstallé le pilote d'imprimante ?"
    answer: "Oui, Microsoft recommande un redémarrage complet du PC après une suppression et une réinstallation de l'imprimante : il relance les services et composants liés à l'impression, ce qu'un simple redémarrage du spouleur ne fait pas toujours."
sources:
  - label: "Microsoft, « Résolution des problèmes d'imprimante hors connexion dans Windows »"
    url: "https://support.microsoft.com/fr-fr/windows/changer-le-statut-d-une-imprimante-de-hors-ligne-%C3%A0-en-ligne-d5a928fc-d91f-d04e-21c5-bbb475ee3a99"
  - label: "HP, « Why Is My HP Printer Offline? Troubleshooting Tips and Fixes »"
    url: "https://www.hp.com/us-en/tech-takes/printers/troubleshooting/why-is-my-hp-printer-offline.html"
---

Une imprimante hors ligne Windows 11 vient presque toujours de l'un de ces quatre points : l'imprimante par défaut mal réglée, une tâche bloquée dans la file d'attente, le service Spouleur d'impression qui ne répond plus, ou un pilote abîmé. Dans cet ordre, la plupart des cas se règlent sans réinstaller quoi que ce soit.

## Imprimante hors ligne Windows 11 : la cause la plus fréquente

Windows 11 peut gérer seul le choix de l'imprimante par défaut, et cocher à ta place une imprimante virtuelle ou un ancien pilote qui ne répond plus. Va dans **Démarrer > Paramètres > Bluetooth et appareils > Imprimantes et scanners**, sélectionne ton imprimante, puis clique sur **Définir par défaut**.

Si le bouton n'apparaît pas, c'est que l'option automatique est active : désactive **Laisser Windows gérer mon imprimante par défaut** en haut de la page, puis reviens choisir ton imprimante manuellement. Microsoft cite aussi deux cases à vérifier sous Windows 10 dans la file d'attente, **Suspendre l'impression** et **Utiliser l'imprimante hors connexion** : si l'une des deux est cochée, elle bloque tout envoi de document, même pour un pilote parfaitement installé.

## Vider la file d'attente d'impression

Un document bloqué suffit à faire passer toute la file hors ligne, y compris les impressions suivantes. Ouvre **Imprimantes et scanners**, sélectionne l'imprimante concernée, puis **Ouvrir la file d'attente**. Sous Windows 11, le menu **...** propose **Annuler tout** ; sous Windows 10, il faut sélectionner chaque document puis **Document > Annuler**.

Si l'annulation reste bloquée, le fichier a du mal à se supprimer tout seul : redémarrer le spouleur, décrit juste après, le débloque dans la grande majorité des cas.

## Redémarrer le service Spouleur d'impression

Le spouleur est le service Windows qui gère toutes les files d'impression. Quand il se bloque, l'imprimante apparaît hors ligne même si elle fonctionne très bien de son côté. Recherche **services** dans la barre des tâches, ouvre **Services**, trouve **Spouleur d'impression** dans la liste, fais un clic droit puis **Redémarrer**.

Si le service refuse de démarrer ou se coupe seul après quelques secondes, ouvre ses **Propriétés** et vérifie que le **Type de démarrage** est réglé sur **Automatique**. Un spouleur sur **Manuel** ou **Désactivé** explique à lui seul des imprimantes qui repassent hors ligne après chaque redémarrage du PC.

## Vérifier le réseau et l'imprimante avant de blâmer Windows

Pour une imprimante Wi-Fi, confirme dans le menu de l'appareil lui-même qu'elle est connectée au même réseau que ton PC, pas au Wi-Fi invité ou à une ancienne box changée depuis. HP recommande, en cas de doute, d'imprimer un rapport de configuration réseau depuis l'écran de l'imprimante pour voir l'adresse IP réelle et comparer avec celle que Windows utilise dans les propriétés du port.

Côté matériel, éteins l'imprimante, débranche-la de l'alimentation pendant 30 secondes, puis rebranche-la et rallume-la : Microsoft place ce geste simple avant toute manipulation logicielle, et il règle une bonne partie des blocages temporaires. Pour une imprimante encore reliée en USB sur un PC qui n'a plus que des ports USB-C, vérifie aussi que le câble ou l'éventuel [hub USB-A multiport](/articles/hub-usb-a-multiport-vieux-peripheriques/) est bien reconnu : un [port USB-C qui ne fonctionne plus](/articles/port-usb-c-ne-fonctionne-plus/) côté PC donne exactement les mêmes symptômes qu'un problème logiciel.

## Pare-feu, antivirus et port WSD : les causes qu'on oublie

Un antivirus ou un pare-feu trop strict peut couper la communication avec l'imprimante réseau sans afficher d'erreur claire, juste un statut hors ligne. HP conseille de désactiver temporairement la protection pour tester, le temps d'une impression, puis de la réactiver aussitôt : si l'imprimante repasse en ligne pendant la coupure, il faut ajouter une exception pour elle plutôt que de laisser l'antivirus désactivé.

Autre point moins connu : certaines imprimantes réseau utilisent un port **WSD** (Web Services for Devices) plutôt qu'une adresse IP classique. Si c'est le cas de la tienne, ouvre les propriétés de l'imprimante, onglet **Ports**, et regarde le type de port utilisé. HP signale que ce mode dépend de deux services Windows, **Function Discovery Provider Host** et **Function Discovery Resource Publication** : ouvre **Services**, vérifie qu'ils sont réglés sur **Automatique** et qu'ils tournent (**En cours d'exécution**), puis redémarre l'imprimante. Si le port WSD continue à poser problème, ajouter un nouveau port fixé sur l'adresse IP de l'imprimante, relevée sur un rapport de configuration réseau imprimé depuis l'appareil, contourne le souci.

## Réinstaller le pilote quand rien d'autre ne fonctionne

Si l'imprimante reste hors ligne après ces étapes, le pilote ou l'installation elle-même est probablement en cause. Dans **Imprimantes et scanners**, sélectionne l'imprimante, clique sur **Supprimer**, confirme, puis relance l'ajout avec **Ajouter un appareil**. Garde l'imprimante allumée et connectée pendant toute l'opération : Windows redétecte alors le bon pilote à partir de zéro, sans garder une configuration de port défaillante.

Termine par un redémarrage complet du PC, pas seulement du spouleur : Microsoft le recommande après une réinstallation, car certains services liés à l'impression ne se relancent proprement qu'au démarrage de Windows.

## Récapitulatif : dans quel ordre chercher

| Signe observé | Cause probable | À vérifier |
|---|---|---|
| Hors ligne juste après un redémarrage du PC | Imprimante par défaut mal réglée | Imprimantes et scanners, option « Laisser Windows gérer » |
| Un seul document bloqué, les autres ne partent pas non plus | File d'attente bloquée | Annuler tout dans la file, puis redémarrer le spouleur |
| Hors ligne par intermittence, surtout en Wi-Fi | Réseau ou adresse IP changée | Rapport de configuration réseau imprimé depuis l'appareil |
| Hors ligne depuis une mise à jour Windows | Pilote abîmé | Suppression et réinstallation de l'imprimante |
| Hors ligne uniquement avec un antivirus actif | Pare-feu ou antivirus | Désactivation temporaire pour tester, puis exception |

Si l'imprimante passe hors ligne uniquement pendant un gros travail d'impression, le souci vient parfois d'ailleurs : voir si elle peut [fonctionner avec une seule cartouche](/articles/imprimer-avec-une-seule-cartouche/) en attendant une recharge, ou comment elle [imprime sans ordinateur](/articles/imprimante-sans-ordinateur/) depuis un téléphone le temps de régler le problème côté Windows.
