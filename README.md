# Ars Aeterna — site

Site public d’Ars Aeterna, société dédiée à la création.

Le site présente **quatre produits**, quatre territoires et une même exigence :

| Produit | Territoire |
| --- | --- |
| Lux Obscura | Image en mouvement |
| Vox Aetherea | Son |
| Via Infinita | Vecteur |
| Nix Stellata | Image matricielle |

## Aperçu local

Aucun build, aucune dépendance, aucun appel réseau à l’exécution.

```sh
cd ars-aeterna-website
python3 -m http.server 4173
# http://127.0.0.1:4173/
```

Un serveur local est recommandé pour prévisualiser le site dans les mêmes conditions qu’en ligne.

Le formulaire de contact n’a pas de backend : il ouvre le logiciel de messagerie du visiteur avec un courriel prérempli. Le visiteur confirme l’envoi ; aucune donnée n’est stockée sur le site.

La page unique regroupe les sections `#suite`, `#telechargements`, `#societe`, `#lexique`, `#convictions` et `#contact`. Les quatre fiches produits restent des pages de détail. Les téléchargements sont gratuits ; les services sont proposés à la demande.

## Structure

```
.
├── index.html                 # page unique : suite, société, lexique, méthode, convictions, contact
├── produits/
│   ├── lux-obscura.html       # fiches produits
│   ├── vox-aetherea.html
│   ├── via-infinita.html
│   └── nix-stellata.html
├── confidentialite.html
├── mentions-legales.html
├── assets/
│   ├── site.css               # tokens + mise en page
│   ├── site.js                # navigation, révélation, contact, horloge locale
│   ├── products/              # icônes officielles des quatre produits
│   ├── video/
│   │   ├── ars-aeterna.mp4    # film d’identité, 1280 × 720, 16 s
│   │   └── ars-aeterna-poster.jpg
│   ├── favicon.svg
│   └── fonts/                 # Space Mono + Cinzel (SIL OFL)
└── docs/
    ├── opus-positionnement.md # proposition Opus
    └── prompt-video-logo.md   # prompt de régénération du film
```

## Identité

L’identité est tirée du dépôt `ars-aeterna-design-system` :

- fond anthracite `#090b0f` / `#15181d` ;
- or champagne `#f5e8bd`, or profond `#d7b06a` ;
- gris chauds pour le texte secondaire ;
- angles nets, filets fins, ombres sobres ;
- `Cinzel` pour le wordmark, en cohérence avec le film ;
- `Space Mono` pour les étiquettes, index et données ;
- grandes compositions typographiques, or réservé aux accents et aux états.

Le wordmark `ARS·AETERNA` est composé en **Cinzel** (SIL OFL), la même police que le film. Il s’écarte volontairement du wordmark mono du splash du design system pour aligner le site sur le film ; Space Mono reste la police des étiquettes, index et données. Les icônes des quatre produits sont les icônes officielles des applications ; aucun symbole de marque n’a été redessiné. Le favicon reste typographique (`ARS`, en mono) en attendant un éventuel favicon officiel.

La charte complète est dans `ars-aeterna-design-system/docs/charte-ui.md` et les tokens dans `ars-aeterna-design-system/packages/design-system/src/tokens/tokens.css`.

## Le film

Le héros intègre un film d’identité de 16 secondes : `assets/video/ars-aeterna.mp4`.

- `ARS` se forme en grains, se lisse, `AETERNA` s’allume en même temps ; la suite des quatre produits apparaît en pied.
- Le film est muet, joué automatiquement une fois ; il se termine sur le lockup complet
  (textes visibles), sans fondu au noir. Un bouton « Revenir au début » permet de le relancer.
- Le cadre du héros est vertical (5:6) : la vidéo 16:9 est recadrée au centre, sur le lockup.
- Si `prefers-reduced-motion` est actif, la vidéo n’est pas jouée : l’image finale (`ars-aeterna-poster.jpg`) est affichée.
- Le wordmark du site est désormais en **Cinzel** (SIL OFL), en cohérence avec le film ; **Space Mono** reste réservé aux étiquettes, index et données.
- Le prompt de régénération est dans [`docs/prompt-video-logo.md`](docs/prompt-video-logo.md).

## Positionnement éditorial

- Quatre **produits**, quatre **territoires**. Le mot « atelier » n’est pas utilisé pour les produits : dans les applications, un atelier est un espace de travail interne.
- Un ton direct, actif, orienté esprit et conception. Pas de discours technique, réseau ou local ; pas d’abonnement, pas de comparaison concurrentielle, pas de promesse de date.
- La liberté, la clarté, l’exigence et l’élan sont exprimés de façon positive.
- Les pages produits décrivent le périmètre réel et les limites publiées, sans transformer le site en audit technique.
- Les fiches produits restent centrées sur les usages, pas sur les spécifications.

## Opus

La proposition complète est dans [`docs/opus-positionnement.md`](docs/opus-positionnement.md).

Résumé : le site reste à quatre produits. Opus Universale est un instrument satellite, pas une cinquième discipline. Il pourra être référencé dans Vox et dans le footer (colonne « Instruments ») après arbitrage du nom public (Opus / VIE) et qualification hôte.

## À personnaliser avant publication

- Adresse de contact : `bonjour@ars-aeterna.studio` (présente dans `index.html`, le formulaire et les pages légales).
- Téléchargements : remplacer les `href="#"` de la section `#telechargements` par les URLs réelles et retirer `data-download-pending` pour activer les liens.
- Mentions légales : hébergeur, immatriculation, responsable de publication.
- Domaine et URLs canoniques / Open Graph.
- Visuels produits : les icônes officielles sont utilisées ; le film du héros est dans `assets/video/` (remplacer la vidéo et son poster si le film évolue).
- Réseaux sociaux éventuels (aucun lien n’est présent aujourd’hui).

## Accessibilité et qualité

- Structure sémantique, lien d’évitement, focus visible, navigation clavier.
- Contrastes alignés sur la charte (texte courant sur fond sombre).
- `prefers-reduced-motion` respecté : révélation désactivée, film remplacé par son image finale.
- Le film est muet ; un bouton « Revenir au début » est accessible au clavier.
- Aucun cookie, aucun traceur, aucune ressource tierce.
- Le contenu reste visible sans JavaScript (les animations sont additives).

## Licence des polices

`Space Mono` est distribué sous SIL Open Font License 1.1. Le texte de licence est dans `assets/fonts/OFL.txt`.

`Cinzel` est également sous SIL Open Font License 1.1 ; le fichier embarqué est `assets/fonts/cinzel-400.woff2`, la licence dans `assets/fonts/OFL-cinzel.txt`.
