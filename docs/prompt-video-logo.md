# Prompt — vidéo de logo ARS / AETERNA

Ce document contient le prompt de régénération de l'ident vidéo « ARS / AETERNA » :
une nuée de grains qui tourbillonne, s'agglutine pour former `ARS` en Cinzel, puis se lisse
derrière une vague de lumière pendant que `AETERNA` s'allume en même temps. Les quatre produits
apparaissent ensuite en pied, sur une seule ligne. Les deux mots se complètent ensemble.

Vidéo de référence (aperçu basse résolution) : `assets/video/ars-aeterna.mp4`.
Version web : 1280 × 720, 30 fps, 16 s. Le master se rend en 1600 × 900.

## Prompt technique (régénération à l'identique)

```text
Régénère à l'identique le film de logo « ARS / AETERNA » décrit ci-dessous.
Vidéo de référence : assets/video/ars-aeterna.mp4

LIVRABLE
- MP4 H.264, 1600 × 900, 30 fps, 16,000 s, yuv420p, faststart, sans audio.
- Rendu image par image, déterministe : même seed = mêmes images.
- 480 images, puis ffmpeg -framerate 30 -c:v libx264 -crf 17 -pix_fmt yuv420p -movflags +faststart.

INTERDITS
- Aucune icône produit (surtout pas le disque éclipsé de Lux Obscura).
- Aucun découpage en quatre zones / quatre produits.
- Aucun son (Vox sera ajouté plus tard).
- Pas de 3D, pas de flare, pas de transition, pas de ligne de balayage visible.
- Aucun point visible sur les mots une fois qu'ils sont formés.
- Pas de ligne « société dédiée à la création » : le pied ne porte que les quatre produits.

IDENTITÉ
- Fond nuit : dégradé #080a0e → #07080b → #06070a.
- Or champagne #f5e8bd, or profond #d7b06a, crème #fff6da.
- Typographie de la maison : Cinzel 400 (SIL OFL, Google Fonts), capitales romaines,
  empattements vifs, fort contraste — surtout pas Space Mono pour le wordmark.
- Typographie des produits et données : Space Mono 400 (SIL OFL, déjà dans le projet).
- Composition centrée, beaucoup de noir, grain fin.

CADRE
- ARS : Cinzel 400, 268 px, interlettrage 3,2 px, centré, ligne de base y = 400.
- AETERNA : Cinzel 400, 80 px, interlettrage 24 px (0,30 em), centré, ligne de base y = 480.
  Ratio ARS / AETERNA ≈ 3,35 : 1.
- Pied produits : Space Mono 400, 15 px, interlettrage 3,3 px, centré, ligne de base y = 748.
  Texte exact : LUX OBSCURA · VOX AETHEREA · VIA INFINITA · NIX STELLATA
- Filet du pied : 1,5 px, largeur 600 px, y = 700, dégradé horizontal
  transparent → rgba(245,232,189,.78) → transparent.
- Halo chaud derrière le mot : radial (800, 380), rayon 760,
  rgba(245,232,189,.10) → rgba(215,176,106,.04) → transparent ;
  il respire lentement (± 0,010 d'alpha, période ≈ 12 s).
- Halo froid en bas à droite : radial (1320, 780), rayon 560, #88a3b3 à 6 %.
- 230 étoiles fixes, 0,4–1,4 px, alpha 5–30 %.
- Vignette : radial (800, 420), 300 → 980, noir 56 % aux bords.
- Grain fixe : 6 000 pixels, alpha 0,8–2,8 %.
- Caméra : très lent travelling optique, échelle 1,021 → 1,004 sur 16 s, pas de translation.

ARS — LA NUÉE QUI TOURBILLONNE, S'AGGLUTINE, PUIS SE LISSE (0 → ≈ 10,10 s)

A. Agglutination
- Le mot est un semis de grains échantillonnés sur la forme des glyphes Cinzel :
  grille de 3,5 px, alpha du glyphe > 60/255, jitter final ± 1,1 px.
- Profondeur : z ∈ [0,32 ; 1]. Chaque grain est un **petit carré**, jamais un cercle :
  taille 2–4 px au repos (2–3 px en vol), alpha = (0,20–0,80) × (0,62 + 0,38 z).
  La couleur est échantillonnée sur le dégradé final du mot à l'abscisse de sa cible
  (#fff6da → #f5e8bd → #d7b06a), avec ± 3 % de luminosité : les grains qui arrivent
  ont déjà la couleur du texte final.
- Position de départ autour de sa cible : distance (80–640 px) × (0,55 + 0,85 z),
  répartition anisotrope (× 1,35 en x, × 0,7 en y).
- Délai par grain = 0,60 + bruit 2D (fréquence 0,006) × 0,95 + aléatoire 0–0,35
  + (1 - z) × 0,15 ; durée 3,00–3,50 s ; easing décéléré : k = 1 - (1 - raw)^2,15.
- Tourbillon : rotation autour de (800, 360) d'un angle
  (0,50 × (1 - k) + 0,025 × sin(t × 0,28 + phase)) × spin,
  spin ∈ ±[0,7 ; 1,2].
- Trajet courbe : décalage tangentiel sin(π × raw) × 130 px max,
  plus une dérive sin/cos qui s'annule à l'arrivée.
- Une fois posé : frémissement ± 0,6 px et scintillement alpha sinusoïdal ;
  les carrés restent alignés en une trame de pixels irrégulière.
- Seeds : 0x3B1F pour les grains, 0xA55E7 pour le décor.

B. Lissage (vague de lumière, pas de balayage)
- Une vague de lumière traverse le mot de gauche à droite entre 6,10 et 10,10 s
  (durée 4,0 s, easing cubic out d'exposant 1,4 : le front part immédiatement, puis se pose).
  Elle démarre avant que les derniers grains soient posés : le lissage et
  l'agglutination se chevauchent, sans temps mort visible.
- Le halo n'est jamais dessiné sur le fond : il n'existe que sur le texte.
  Sur la forme pleine, une bande crème (largeur 320 px, centrée sur le front, alpha .55)
  est appliquée en `source-atop` : seules les lettres s'éclairent.
  Sur les grains, une gaussienne (sigma 90 px autour du front) rapproche la couleur
  de (255, 246, 218) et augmente l'alpha de 35 % : seuls les carrés s'allument.
- Le masque de la forme pleine a un bord doux de 160 px (de front - 140 px à front + 20 px).
- La forme pleine est dessinée **sous** les grains ; les grains s'éteignent en se réduisant,
  pas en wipe. Aucun halo n'est visible dans les zones vides du fond.
- Les grains ne sont pas coupés net : leur alpha suit une rampe de 240 px
  (de cible.x - 60 à cible.x + 180), leur taille diminue de 48 % et ils montent
  de 3,5 px pendant qu'ils s'éteignent.
- Les grains s'éteignent quand le front les dépasse :
  alpha du grain = 1 - smoothstep(cible.x - 60 ; cible.x + 180 ; front).
- Remplissage : Cinzel 400, 268 px, dégradé horizontal #fff6da → #f5e8bd → #d7b06a ;
  halo : shadowColor rgba(245,232,189,.20), blur 18 px.
- À 10,10 s, ARS est parfaitement net, sans aucun point, aussi propre que AETERNA.

AETERNA — LA LUMIÈRE QUI TRACE (6,10 → ≈ 10,10 s)
- Le mot s'allume en même temps que ARS : même départ à 6,10 s, même fin à 10,10 s.
- Il apparaît progressivement de gauche à droite en 4,0 s, derrière un front de lumière.
- Aucune lame ni halo sur le fond : la lumière ne se voit que sur les lettres.
  Le masque des lettres a un bord doux de 48 px ; une bande crème
  (de front - 100 px à front + 30 px, alpha .75) est appliquée en `source-atop`
  pour éclairer le bord d'apparition des lettres.
- Lettres : Cinzel 400, 80 px, or clair rgba(230,202,146,.96),
  halo shadowBlur 10, opacité finale ≈ 0,96.
- Aucune poussière sur AETERNA.

PIED PRODUITS (10,25 → 11,90 s)
- Après que les deux mots sont allumés, le filet se déploie du centre vers les bords
  (largeur 0 → 600 px, 10,25–11,10 s).
- Puis la ligne des quatre produits apparaît en fondu (10,80–11,90 s),
  avec une tiny translation verticale de 5 px vers le haut.
- Une seule ligne, pas quatre blocs : LUX OBSCURA · VOX AETHEREA · VIA INFINITA · NIX STELLATA.
- Space Mono 15 px, interlettrage 3,3 px, rgba(170,169,164,.68).
- Aucune autre ligne : pas de « société dédiée à la création ».

MOUVEMENT ET VIE (sur toute la durée)
- Lent travelling optique de 1,021 à 1,004 sur 16 s.
- Le halo chaud respire, les poussières ambiantes dérivent lentement.
- Un passage de lumière très doux traverse le lockup de 12,2 à 13,8 s, uniquement sur le texte
  (appliqué en `source-atop` sur ARS et AETERNA) : aucun reflet sur le fond.
- Pas de temps mort figé : même pendant les tenues, quelque chose respire.

FIN (11,90 → 16 s)
- Tenue du lockup complet (maison + pied produits).
- Fondu d'entrée 0–1,0 s ; pas de fondu de sortie : la dernière image est le lockup complet,
  textes visibles.
- Le film s'ouvre sur un noir qui s'éclaircit et se termine sur le lockup, sans fondu au noir.

CRITÈRES D'ACCEPTATION
- À 2 s : la nuée tourne et se contracte.
- À 5 s : ARS se lit en grain, en écriture serif, par paquets de pixels.
- À 6,8 s : le lissage a déjà commencé alors que les derniers grains se posent ;
  AETERNA s'allume en dessous — le grain et le mot propre se chevauchent.
- À 10,10 s : ARS et AETERNA se complètent ensemble ; ARS est net, sans aucun point.
- À 11,90 s : le pied produits est en place, une seule ligne, sans autre mention.
- À 14 s : ARS lissé + AETERNA + les quatre produits, centrés.
- À 16 s : dernière image = lockup complet visible, aucun fondu au noir.
- Aucun produit représenté par son icône, aucune ligne de balayage visible.
```

## Prompt court (modèle text-to-video)

Pour Sora, Veo, Kling, etc. — le rendu sera une interprétation, pas une reproduction exacte.

```text
A 16-second silent cinematic logo ident, 16:9, pure near-black night (#07080b),
with a very slow, almost imperceptible optical push-in.
A cloud of tiny champagne-gold squares — like pixels of dust — drifts and slowly swirls in the dark,
then agglomerates in uneven clusters until the word "ARS" condenses out of them. The letters are set
in Cinzel, an inscriptional Roman serif — sharp serifs, high contrast, nothing rounded.
Each square takes its colour from the final word's gradient, so the arriving grains already look
like the finished type. The letters stay pixelated, then a soft wave of warm light travels across
them from left to right and the squares dissolve inward behind the wave; the word resolves into
a clean, solid champagne-gold serif wordmark, no pixels left, no visible scan line.
At the same time, below, a thin blade of warm light traces the smaller word "AETERNA"
in the same serif, from left to right; the letters appear progressively behind the light,
with a soft, slightly trembling glow. Both words start and finish together.
Then a hairline rule unfolds under the lockup and a single line of four product names
appears in a fine monospace — LUX OBSCURA · VOX AETHEREA · VIA INFINITA · NIX STELLATA —
small, letter-spaced, muted. Nothing else under it.
End on the full lockup, centered, with a soft breathing halo.
Style: minimal, poetic, high-end maison identity, deep blacks, champagne gold, subtle film grain,
no product icons, no panels, no 3D, no lens flares, no sound.
```

## Notes de production

- L'animation est rendue en Canvas 2D (1600 × 900), image par image, avec un PRNG déterministe
  (mulberry32) : les seeds du prompt garantissent la reproductibilité.
- Cinzel est sous SIL OFL ; le fichier utilisé pour le rendu est `cinzel-400.ttf`
  (Google Fonts). Space Mono est déjà dans `assets/fonts/`.
- L'encodage se fait avec ffmpeg en H.264, `yuv420p`, `+faststart`.
- Le son est volontairement absent : il sera composé plus tard pour Vox Aetherea.
- Le projet ne dépend d'aucune bibliothèque : un navigateur headless suffit pour le rendu.
