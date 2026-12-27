---
title: thermoAlternateView
author: SupraDolph
date: 2021-04-15 00:00:00 +0100
# categories: [jeedom-doc, openWrt]
# tags: []
toc: true
pin: true
lang: fr_FR
---

## Description

Ce plugin est une alternative d'affichage au widget standard du plugin Thermostat. Il ne s'agit pas d'un thermostat autonome et n'est pas compatible avec d'autre thermostats.

## Prérequis et dépendances

Le plugin **thermostat** doit être configuré avec au moins un thermostat actif.

Le plugin **agenda** est facultatif mais est nécessaire afin d'afficher l'heure de prochaine consigne.

### Configuration des modes du plugin Thermostat

Le sélecteur de modes utilise des icônes qui sont associés au nom du mode du thermostat. Pour que le visuel soit optimal (icônes), le thermostat doit comporter des modes ayant pour nom **Jour**, **Nuit**, **Confort**, **Eco**, **Boost**, **Télétravail**, **Vacances**, **Vacance**, **Hors gel**, **Confort -2**, **Cheminée**, **Bain**, **Douche**, **Serviettes**, **Serviette** et/ou **Absent**.

![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewConfigModes.png)

## Rendu visuel

### Halo

Halo est le visuel par défaut des nouveaux widgets. Pour l’essayer sur un widget existant, choisissez **Halo** dans **Template** et sauvegardez. Vous pouvez revenir à votre ancien visuel à tout moment.

![Halo — PC](/jeedom-doc/{{ page.title }}/images/Halo-PC.png)

![Halo — mobile](/jeedom-doc/{{ page.title }}/images/Halo-mobile.png){: width="382" }

### Dark

![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewDark.png)

### Light

![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewLight.png)

### DarkAtmo

![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewDarkatmo.png)

### SimpleLight

![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewSimplelight.png)

Pensez à configurer les couleurs des modes chauffage, climatisation et suspendu.

### SimpleDark

![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewSimpledark.png)

Pensez à configurer les couleurs des modes chauffage, climatisation et suspendu.

## Configuration

### Ajout d'un widget

Depuis le menu de gestion, ajoutez un widget. ![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewConfigMain.png)

### Configuration générale du widget

*   **Nom de l'équipement thermoAlternateView** : Il s'agit du nom affiché en haut du widget
*   **Objet parent** : Permet de classer le widget dans Jeedom
*   **Catégorie** : Permet de catégoriser le widget dans Jeedom
*   **Activer/ Visible** : Permet d'activer/ afficher le widget dans Jeedom
*   **Thermostat** : Permet de sélectionner le thermostat dont le widget va remplacer le rendu
*   **Template** : Permet de choisir le rendu visuel du widget

![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewConfigEquipement.png)

### Configuration des options du widget

*   **Unité** : Unité de température affichée sur le widget (° par défaut)
*   **Utiliser la couleur de fond du widget** : Permet d'utiliser la couleur de widget Jeedom plutôt que celle du template
*   **Température extérieure visible** : Permet d'afficher la température extérieure (configurée dans le thermostat)
*   **Hygrométrie visible** : Permet d'afficher l'hygrométrie
*   **Commande d'hygrométrie** : Consigne d'hygrométrie affichée sur le thermostat
*   **Sonde CO₂ (ppm)** permet de sélectionner une commande numérique. Videz le champ pour masquer la mesure.
*   **Afficher la température ambiante en premier** est disponible sur Simple Light et Simple Dark. Un clic sur le cercle affiche l’autre valeur pendant cinq secondes.
*   **Puissance visible** : Permet d'afficher la puissance (configurée dans le thermostat)
*   **Masquer les modes** : Permet de ne pas afficher le sélecteur de modes
*   **Afficher la prochaine consigne (agenda)** : Affiche l'heure de la prochaine consigne de chauffage (expérimental). Cette fonctionnalité nécessite le plugin agenda.
*   **Afficher le nom de l'évènement (agenda)** : Affiche le nom du prochain évènement. Cette fonctionnalité nécessite le plugin agenda.
*   **Couleur icône mode chauffage** : Permet de modifier la couleur de l'icône de chauffe
*   **Couleur icône mode climatisation** : Permet de modifier la couleur de l'icône de refroidissement
*   **Couleur icône mode suspendu** : Permet de modifier la couleur de l'icône du mode suspendu
*   **Couleur icône verrouillé** : Permet de modifier la couleur de l'icône de verrouillage

![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewConfigOptions.png)

## Bugs connus

1.  Après chaque mise à jour merci de forcer la réactualisation du cache du navigateur
2.  Le rafraîchissement de la prochaine consigne ne fonctionne pas toujours
3.  La mise à jour ne fonctionne pas. Si vous êtes sous Jeedom V3 la dernière version supportée est la V2.4 

## Changelog

[V5.1.1 — Agenda et arrondis sur les visuels Simple](https://github.com/SupraDolph/thermoalternateview/releases/tag/5.1.1) — 27/12/2026

- **Agenda** — La ligne « Prochaine consigne » affiche l’heure et, si l’option est activée, le nom de l’événement sans le code HTML de son icône.
- **Simple Light et Simple Dark** — Sur PC et mobile, la consigne et la température ambiante sont arrondies au dixième dans le cercle. Les boutons + et − utilisent la valeur exacte. Par exemple, une consigne de 19,75 °C s’affiche à 19,8 °C et un appui sur + envoie 20,75 °C.

Vos réglages sont conservés. Sur les petites tuiles PC des visuels historiques, les noms d’événements longs peuvent encore être tronqués.

[V5.1 — CO₂, température ambiante et modes sur mobile](https://github.com/SupraDolph/thermoalternateview/releases/tag/5.1) — 27/12/2026

- **CO₂** — Les six visuels peuvent afficher une mesure de CO₂. Dans **Options → Sonde CO₂ (ppm)**, sélectionnez une commande numérique en ppm. Laissez le champ vide pour masquer la mesure.
- **Simple Light et Simple Dark** — Cochez **Afficher la température ambiante en premier** pour inverser l’affichage par défaut. Un clic sur le cercle affiche l’autre valeur pendant cinq secondes. Le cercle de chauffe retrouve sa couleur lorsque les couleurs par défaut sont utilisées.
- **Mobile** — Les modes défilent dans la tuile lorsque la place manque. Les titres longs sont tronqués. Sur Lightatmo et Darkatmo, les températures à deux décimales tiennent dans le cadran.
- **Dashboard** — Recherchez « Thermo », « thermoAlternateView » ou un tag de l’équipement pour retrouver les six visuels. La recherche par nom fonctionne aussi sur Halo.

Les réglages existants sont conservés. Sur PC, les problèmes d’affichage connus des petites tuiles Dark, Lightatmo et Darkatmo restent présents.

[V5.0.1 — Halo](https://github.com/SupraDolph/thermoalternateview/releases/tag/5.0.1) — 26/12/2026

Correction d’un problème qui pouvait rendre la tuile Halo invisible dans les Designs Jeedom, notamment après un changement de visuel. Après la mise à jour, rechargez la page du Design. Vous pouvez conserver vos équipements et leurs réglages.

[V5.0 — Halo](https://github.com/SupraDolph/thermoalternateview/releases/tag/5.0) — 26/12/2026

*   Halo devient le visuel par défaut des nouveaux widgets. Les widgets existants conservent leur visuel.
*   Réglez la consigne par pas de 0,5 °C en touchant le cercle, en déplaçant la poignée ou avec les boutons + et −.
*   Le cadran indique l’état de chauffe, la température ambiante et l’écart à la consigne au dixième de degré.
*   La tuile s’adapte à sa taille sur PC et mobile. En paysage, les commandes passent à droite du cercle. Un format compact est prévu pour les petites tuiles.
*   Les modes, la température extérieure, l’humidité et la puissance dépendent des commandes disponibles et des options choisies. Pour afficher la prochaine consigne, activez l’agenda lié au thermostat et cochez l’option correspondante.

V4.1 - 23/03/2023

*   L'icon de chauffe n'apparaissait pas lors du chargement de la page

V4.0 - 17/02/2023

*   Compatibilité Jeedom 4.4 (Mise à jour des infos)

V3.5 - 05/11/2021

*   Ajout de nouveaux icons pour : bain, serviette et douche

V3.4 - 19/10/2021

*   Compatible Jeedom 4.2 (SVG)

V3.3 - 15/04/2021

*   Correction en mode hystérésis : La commande de puissance n'existe pas
*   Détermination du prochain mode lorsqu'il n'y a pas de commande de fin utilisée

V3.2 - 19/12/2020

*   Correction du bug de détermination de la prochaine consigne lors de l'utilisation d'une consigne de thermostat et non d'un mode dans l'agenda
*   Ajout des modes télétravail et cheminée

V3.1 - 23/11/2020

*   Arrondi de l'information d'hygrométrie (bug d'affichage)
*   Ajout d'un mode boost

V3.0 - 21/11/2020

*   Suite à la suppression de l'information hygrométrie dans le plugin thermostat, ajout de la commande dans la configuration

>[!IMPORTANT]
>
>La consigne d'humidité a été supprimée du plugin thermostat. Afin de continuer à avoir cette information sur le plugin, veuillez configurer l'option associée.

V2.9 - 18/06/2020

*   SimpleLight/Dark : La température interne n'était pas mise à jour

V2.8 - 06/05/2020

*   Revue de l'ordre des modes
*   Pour SimpleLight/Dark : Affiche la température quand le thermostat est éteint

V2.7 - 02/05/2020

*   Ajout des objets du mode design
*   Bugfixes pour SimpleLight et SimpleDark

V2.6 - 01/05/2020

*   Correction % humidité
*   Ajout des template SimpleLight et SimpleDark

V2.5 - 09/03/2020

*   Bugfixes
*   Revue du chargement des SVG pour éviter l'image résiduelle

V2.4 - 25/10/2019

>[!IMPORTANT]
>
>Il s'agit de la dernière version pour Jeedom V3

*   Compatibilité Jeedom v4
*   Compatibilité php 7.3

V2.3 - 20/10/2019

*   ATTENTION : Il faut vider le cache du navigateur et revalider les nouveaux paramètres dans la configuration !
*   Ajout du template darkatmo
*   Corrections esthétiques

V2.2 - 27/02/2019

*   Ajout de la puissance
*   Bugfix vue mobile template Dark

V2.1 - 26/02/2019

*   Bugfix

V2.0 - 20/01/2019

*   Optimisation de l'espace
*   Traduction en_US
*   Ajout de l'hygrométrie

V1.12 - 27/12/2018

*   Correction regression agendas inactifs
*   Ajout du nom de l'évènement

V1.11 - 25/12/2018

*   Correction du problème de taille de widget à l'initialisation
*   Correction du problème d'agendas inactifs qui étaient pris en comptes

V1.10 - 14/12/2018

*   Ajout de la documentation
*   Correction de la régression sur la catégorie

V1.9 - 23/12/2017

*   Affichage des statistiques en mode dialogue
*   Ajout des catégories (ex: chauffage) dans la configuration du widget

V1.8 - 29/11/2017

*   Mettre un icon ventilateur en mode froid et gestion de sa couleur
*   Ajout des modes Hors Gel et Confort -2
*   En backoffice, factorisation des images pour les différents visuels

V1.7 - 23/11/2017

*   Choix de l'unité (°, %)
*   Afficher le prochain changement d'agenda
*   Gestion du mode "vacance"

V1.6 - 18/11/2017

*   Ajouter le lien vers les historiques des commandes de température
*   Couleur du cadenas verrouillé
*   Gestion du mode suspendu

V1.5 - 16/11/2017

*   Changer la couleur de l'icône sur le market : Identité visuelle requise par développeur
*   Ajouter des icons pour d'autres noms de mode : à jour et nuit

V1.4 - 15/11/2017

*   Prise en charge de la configuration avancée d'affichage du Widget
*   Possibilité de masquer les modes
*   Possibilité de changer la couleur de la flamme de chauffe

V1.3 - 12/11/2017

*   Correction du bug sur le bouton de verrouillage du template dark

V1.2 - 11/11/2017

*   Factorisation du code
*   Ajout du plugin Dark
*   Ajout de la température extérieure

V1.1 - 09/11/2017

*   Correction de bug
*   Ajout de la vue mobile
*   Ajout du lien vers les statistiques

V1.0

*   Version initiale
