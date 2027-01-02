---
title: "Imprimante ne se connecte pas au wifi : que faire ?"
description: "Ton imprimante ne se connecte pas au wifi ? Les vérifications par marque (HP, Canon, Epson, Brother) pour la relier au réseau, dans l'ordre."
pubDate: 2026-12-17
updatedDate: 2026-12-29
author: "Hugo B."
pinHook: "Ton imprimante *ne se connecte pas* au wifi ?"
pinSub: "Les vérifications par marque, dans l'ordre, avant d'abandonner."
keywords: ["imprimante ne se connecte pas au wifi", "imprimante ne trouve pas le réseau wifi", "connecter une imprimante au wifi", "imprimante hp canon epson brother wifi"]
category: "peripheriques"
coverAlt: "Imprimante blanche aux voyants verts allumés, posée sur une table dans une pièce sombre aux lumières floues"
draft: false
faq:
  - question: "Pourquoi mon imprimante ne trouve-t-elle pas mon réseau wifi ?"
    answer: "Le plus souvent, le signal est trop faible ou un obstacle (mur épais, meuble, étage) coupe la liaison avec le routeur. Canon et Epson citent aussi les interférences d'un four à micro-ondes ou d'un appareil Bluetooth proche, et un SSID en mode furtif que l'imprimante ne détecte pas tant qu'il n'est pas saisi à la main."
  - question: "Faut-il connecter l'imprimante en 2,4 GHz ou en 5 GHz ?"
    answer: "En 2,4 GHz par défaut : beaucoup d'imprimantes ne gèrent pas du tout la bande 5 GHz, et Brother précise que certains de ses modèles ne reconnaissent qu'une partie des canaux 5 GHz, jamais le mode automatique du routeur. La portée est aussi meilleure en 2,4 GHz, ce qui compte pour un appareil resté loin de la box."
  - question: "Comment réinitialiser les paramètres wifi d'une imprimante ?"
    answer: "Le menu exact change selon la marque, mais le principe est le même : repartir d'une configuration réseau vierge avant de resaisir le SSID et le mot de passe. Epson recommande de passer par son propre outil, Epson Setup Navi, une fois les paramètres réinitialisés depuis le panneau de l'imprimante."
sources:
  - label: "HP, « Fix Wireless Printer Issues »"
    url: "https://support.hp.com/topic/wireless-printing"
  - label: "Canon, « Imprimante introuvable sur le Wi-Fi »"
    url: "https://ij.manual.canon/ij/webmanual/Manual/All/TS5300%20series/FR/NTR/ntr_t_01_01_02.html"
  - label: "Epson, « Problèmes courants liés au Wi-Fi et comment les résoudre »"
    url: "https://www.epson.eu/fr_EU/faq/KA-02058"
  - label: "Brother, « Si vous rencontrez des difficultés avec le réseau de votre appareil | HL‑JF1 »"
    url: "https://support.brother.com/g/s/id/htmldoc/printer/hljf1/fre/html/GUID-E32F21F9-5101-48B0-99F1-8672DF9B8B73_1.html"
---

Quand une imprimante ne se connecte pas au wifi, la cause vient presque toujours de l'un de ces points : un réseau différent de celui de l'ordinateur, une bande 5 GHz non prise en charge, un signal trop faible, ou un pare-feu qui bloque la liaison. Les vérifications précises changent un peu d'une marque à l'autre, mais l'ordre à suivre reste le même avant de conclure à une panne.

## Imprimante ne se connecte pas au wifi : les vérifications communes à toutes les marques

Avant de chercher du côté de la marque, quatre points reviennent chez HP, Canon, Epson et Brother. Vérifie que l'ordinateur ou le téléphone utilisé pour la configuration est sur le même réseau que celui visé par l'imprimante, pas sur un réseau invité ni sur une ancienne box changée depuis. Beaucoup d'imprimantes ne reconnaissent que la bande 2,4 GHz : si ta box diffuse un SSID séparé pour le 5 GHz, utilise celui en 2,4 GHz pendant la configuration.

Rapproche ensuite l'imprimante du routeur, au moins le temps du test. Canon et Epson signalent tous deux que les murs épais, le béton, le métal et les changements d'étage dégradent le signal, tout comme un four à micro-ondes ou un appareil Bluetooth placé à proximité. Pour finir, éteins l'imprimante et le routeur, attends une dizaine de secondes, puis rallume d'abord le routeur. Un antivirus ou un pare-feu trop strict peut aussi couper la communication sans afficher d'erreur claire : désactive-le un instant pour tester, et ajoute une exception pour l'imprimante si cela résout le problème.

## HP : réinstaller le logiciel plutôt que chercher un réglage caché

HP recommande de partir sur une base propre plutôt que de chercher un réglage réseau précis. Désinstalle le logiciel de l'imprimante depuis le Panneau de configuration Windows (Programmes et fonctionnalités), débranche le câble USB s'il y en a un, puis assure-toi que l'imprimante est allumée, les cartouches installées et du papier chargé.

Rends-toi ensuite sur 123.hp.com : le site détecte le pilote adapté à ton modèle et guide toute la configuration de la connexion, wifi comprise. Si la connexion échoue encore après cette étape, HP renvoie vers son document dédié au dépannage de la connexion wifi, accessible depuis la page de support du modèle, ou vers l'assistant virtuel HP pour un dépannage guidé pas à pas.

## Canon : vérifier le SSID, activer le wifi et contrôler le pare-feu

Sur une imprimante Canon, commence par l'écran LCD : l'icône wifi doit être visible. Si elle manque, le mode sans fil est simplement désactivé et il faut l'activer dans les paramètres réseau de l'imprimante avant toute autre vérification.

Compare ensuite le SSID et le mot de passe affichés sur l'imprimante avec ceux du routeur : Canon rappelle que le nom de réseau en 2,4 GHz et celui en 5 GHz sont deux identifiants distincts, et que les mots de passe sont sensibles à la casse. Si l'adresse IP est réglée manuellement, repasse en DHCP (adressage automatique) sauf raison précise de faire autrement. Le logiciel IJ Network Device Setup Utility, installé avec le pilote, diagnostique l'état de la connexion en quelques clics. Enfin, vérifie que le pare-feu du logiciel de sécurité autorise les programmes Canon à accéder au réseau.

## Epson : repartir d'une configuration propre avec Epson Setup Navi

Epson distingue trois situations : l'imprimante qui ne détecte pas le réseau, l'échec pendant la configuration, et la connexion qui se coupe après coup. Dans les trois cas, le premier réflexe est de débrancher tout matériel intermédiaire, répéteur wifi, prolongateur ou switch, pour relier l'imprimante directement au routeur le temps du test.

Si une configuration précédente a échoué, Epson conseille de réinitialiser les paramètres réseau de l'imprimante avant de recommencer : le chemin de menu varie selon le modèle, et sur les appareils sans écran il faut généralement allumer l'imprimante en maintenant le bouton marqué d'un « i ». Lance ensuite Epson Setup Navi depuis le site du support, en sélectionnant ton modèle précis : l'outil détecte l'imprimante et termine la configuration wifi à ta place. Un dernier point à vérifier si le SSID ne s'affiche pas correctement : Epson précise que ses imprimantes ne reconnaissent pas les réseaux invités ni les noms de réseau avec des caractères non standards.

## Brother : filtrage MAC, SSID masqué et canal 5 GHz

Chez Brother, deux causes reviennent souvent et sont faciles à manquer. Si le routeur filtre les appareils par adresse MAC, celle de l'imprimante (visible sur son panneau de commande) doit figurer dans la liste autorisée. Si le SSID est masqué, en mode furtif, il faut le saisir à la main plutôt que compter sur la détection automatique, en copiant exactement le nom et la clé indiqués dans la documentation du routeur.

Sur un réseau en 5 GHz, Brother précise que certains de ses modèles ne prennent en charge qu'une liste limitée de canaux : si le routeur est réglé sur « Auto », force-le sur un canal compatible plutôt que de laisser l'imprimante deviner. Pour un diagnostic rapide, imprime le rapport WLAN depuis le menu de l'imprimante : il affiche un code d'erreur qui pointe directement vers la bonne correction. La fonction « Récupérer WLAN », présente sur la plupart des modèles récents, relance aussi la connexion sans tout reconfigurer.

## Le wifi direct, une solution de secours sans passer par la box

Si la box elle-même pose problème (panne du routeur, réseau saturé), une autre option existe sur la plupart des imprimantes récentes : le wifi direct. L'imprimante crée alors son propre réseau et le téléphone ou l'ordinateur s'y connecte directement, sans passer par la box. Brother documente cette fonction sous le nom « Wi-Fi Direct » : sur certains de ses modèles sous Android, la liaison se coupe après environ six minutes d'inactivité, et il vaut mieux dans ce cas repasser par la méthode WPS à un bouton. Avant d'y recourir, un test de ping depuis l'ordinateur vers l'adresse IP de l'imprimante permet de vérifier si la liaison réseau existe déjà entre les deux appareils, séparément du reste de l'installation.

## Que faire si l'imprimante refuse toujours de se connecter ?

Si aucune de ces pistes ne fonctionne, le pilote est souvent en cause : désinstalle-le entièrement, redémarre le PC, puis réinstalle-le avec l'imprimante allumée et à portée du routeur pendant toute l'opération. Si elle finit par se connecter mais réapparaît ensuite comme [imprimante hors ligne sous Windows](/articles/imprimante-hors-ligne-windows-11/), c'est un problème différent, côté spouleur ou pilote par défaut, qui se règle une fois le wifi réglé.

En attendant d'avoir résolu le problème, deux solutions dépannent le temps de finir une impression urgente : brancher l'imprimante en USB directement sur un PC, ou passer par une [impression sans ordinateur](/articles/imprimante-sans-ordinateur/) depuis une clé USB ou une carte mémoire sur les modèles qui le permettent. Et si le souci touche une imprimante qui tourne encore avec une seule cartouche en attendant une recharge, la question de savoir si elle peut [fonctionner avec une seule cartouche](/articles/imprimer-avec-une-seule-cartouche/) se pose séparément du réseau.

Pour les pannes plus larges du poste de travail (écran, clavier, souris), le [guide de dépannage par panne](/articles/sos-poste-de-travail-guide-depannage/) regroupe les diagnostics les plus fréquents dans le même esprit : dans l'ordre, sans tout réinstaller d'entrée.

## Les étapes dans l'ordre

- Même réseau, même bande (2,4 GHz de préférence), imprimante proche du routeur le temps du test.
- HP : réinstalle via 123.hp.com plutôt que de chercher un réglage isolé.
- Canon : SSID, mot de passe et pare-feu, avec IJ Network Device Setup Utility pour diagnostiquer.
- Epson : matériel intermédiaire débranché, réinitialisation réseau, puis Epson Setup Navi.
- Brother : filtrage MAC, SSID masqué et canal 5 GHz, avec le rapport WLAN pour le code d'erreur exact.
- En dernier recours, désinstalle et réinstalle le pilote avec l'imprimante allumée à proximité.
