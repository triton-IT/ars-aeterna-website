# Ars Aeterna — site

Site public d’Ars Aeterna, dédié à la création.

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
│   ├── logo/
│   │   ├── ars-aeterna-double-a.svg  # logo officiel : double A dans le cadre décalé
│   │   ├── ars-aeterna-matrix.svg    # matrice : cadre vide (carré + cercle décalés)
│   │   └── ars-aeterna-mark.svg      # même emblème, à l’échelle pour l’en-tête et le pied de page
│   ├── favicon.svg            # même emblème sur fond anthracite
│   ├── fonts/                 # Ars Aeterna (SIL OFL) + licence
│   └── lettrines/             # lettrines A–Z (SVG enluminé + sobre), CSS et démo
└── docs/
    ├── opus-positionnement.md # proposition Opus
    └── propositions/          # proposition graphique du logo
```

## Identité

L’identité est tirée du dépôt `ars-aeterna-design-system` :

- fond anthracite `#090b0f` / `#15181d` ;
- or champagne `#f5e8bd`, or profond `#d7b06a` ;
- gris chauds pour le texte secondaire ;
- angles nets, filets fins, ombres sobres ;
- `Ars Aeterna` (Capitalis 0.7) pour tous les textes, titres, étiquettes et données ;
- titres composés en capitales Capitalis (esprit inscrit romain), minuscules humanistes réservées au texte courant ;
- grandes compositions typographiques, or réservé aux accents et aux états ;
- lettrines enluminées / sobres pour les ouvertures de texte (accueil et fiches produits).

Le logo officiel reprend les proportions du cadre de l’Homme de Vitruve — un carré et un cercle d’or, le cercle ayant un rayon de 3/5 du côté du carré, son centre placé à 1/10 du côté au-dessus de celui du carré et tangent à la base de celui-ci — et renferme un **double A** en miroir vertical, traité en biseau marqué (liseré clair et ombre à l’intérieur de la lettre), contenu dans le carré et dans le cercle, dont les pieds du A renversé sont posés sur le bord intérieur du haut du carré : le A renversé en haut évoque des bras levés, le A du bas des jambes, et les deux initiales disent *Ars Aeterna*. Le cadre vide est conservé comme **matrice de marque** pour les contenus et déclinaisons. Le même emblème est repris pour la marque de l’en-tête et du pied de page ainsi que pour le favicon (sur fond anthracite). Le wordmark `ARS·AETERNA` et toute la typographie du site sont composés en **Ars Aeterna** (SIL OFL), la police de marque. Les icônes des quatre produits sont les icônes officielles des applications ; aucun symbole de produit n’a été redessiné.

La charte complète est dans `ars-aeterna-design-system/docs/charte-ui.md` et les tokens dans `ars-aeterna-design-system/packages/design-system/src/tokens/tokens.css`.

## Le logo

Le logo d’Ars Aeterna est le **double A dans le cadre de Vitruve décalé**, contenu dans le carré et dans le cercle.

- Logo officiel (emblème complet) : `assets/logo/ars-aeterna-double-a.svg` (panneau du héros).
- Matrice de marque (cadre vide) : `assets/logo/ars-aeterna-matrix.svg`.
- Marque (même emblème) : `assets/logo/ars-aeterna-mark.svg` (en-tête et pied de page).
- Favicon (même emblème sur fond anthracite) : `assets/favicon.svg`.
- Wordmark : `ARS·AETERNA` en Ars Aeterna, accompagné du descripteur en Ars Aeterna.
- Punchline : « Un cadre, pas une limite. »
- La proposition graphique complète est dans `docs/propositions/`.

## Positionnement éditorial

- Quatre **produits**, quatre **territoires**. Le mot « atelier » n’est pas utilisé pour les produits : dans les applications, un atelier est un espace de travail interne.
- Un ton direct, actif, orienté esprit et conception. Pas de discours technique, réseau ou local ; pas d’abonnement, pas de comparaison concurrentielle, pas de promesse de date.
- La liberté, la clarté, l’exigence et l’élan sont exprimés de façon positive.
- Les fiches produits d’Ars Aeterna sont des synthèses éditeur : intention, territoire et aperçu visuel. Le détail des capacités, du périmètre et de l’essai se trouve sur les sites dédiés, accessibles depuis le menu et un appel à l’action.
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
- Visuels produits : les icônes officielles sont utilisées ; le logo est dans `assets/logo/` et le favicon dans `assets/favicon.svg`.
- Réseaux sociaux éventuels (aucun lien n’est présent aujourd’hui).

## Accessibilité et qualité

- Structure sémantique, lien d’évitement, focus visible, navigation clavier.
- Contrastes alignés sur la charte (texte courant sur fond sombre).
- `prefers-reduced-motion` respecté : révélation désactivée.
- Le logo est fourni en SVG avec un texte alternatif sur le panneau du héros.
- Aucun cookie, aucun traceur, aucune ressource tierce.
- Le contenu reste visible sans JavaScript (les animations sont additives).

## Licence des polices

La police du site est **Ars Aeterna** (Capitalis 0.7), distribuée sous SIL Open Font License 1.1. Les fichiers embarqués sont `assets/fonts/ars-aeterna-regular.woff2` (texte) et `assets/fonts/ars-aeterna-semibold.woff2` (titres, graisses 500–700), la licence dans `assets/fonts/OFL.txt`.

Les lettrines sont des SVG originaux dérivés des capitales Capitalis ; la feuille de style `assets/lettrines/lettrines.css` fournit les classes `.lettrine`, `.lettrine--a` … `--z` et la variante `.lettrine--sobre`.
