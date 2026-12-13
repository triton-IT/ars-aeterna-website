# Opus Universale — positionnement et place dans l’écosystème Ars Aeterna

**Statut :** proposition de travail — décembre 2026.  
**Périmètre :** marque, place dans la suite, référencement sur le site et dans Vox.  
**Décision attendue :** intégrer Opus aux produits, en faire une marque séparée référencée dans Vox, ou ne pas le référencer.

---

## Résumé exécutif

Ars Aeterna présente aujourd’hui **quatre produits**, chacun attaché à un territoire :

| Produit | Territoire | Métier |
| --- | --- | --- |
| Lux Obscura | Image en mouvement | Montage, couleur, livraison |
| Vox Aetherea | Son | Composition, enregistrement, mixage, mastering |
| Via Infinita | Vecteur | Illustration, lettering, prépresse |
| Nix Stellata | Image matricielle | Dessin, retouche, pixel, export |

Opus Universale n’est pas un cinquième territoire. C’est un **instrument audio modulaire** — un plugin VST3/AUv3, avec ses propres logiques d’hôte, de distribution et de support. Le présenter comme un cinquième produit de la suite diluerait la taxonomie des quatre territoires et créerait deux récits audio concurrents (Vox et Opus).

**Recommandation : option B, en deux temps.**

1. **Maintenant — aucune mention publique d’Opus.** Le site reste à quatre produits. C’est volontaire et ce n’est pas un oubli. Cette phase correspond, de fait, à l’option C.
2. **Plus tard — une marque séparée, référencée dans Vox.** Opus devient une collection d’instruments satellite d’Ars Aeterna, avec sa propre page et sa propre marque, et une mention contextuelle dans Vox — pas une cinquième carte dans la suite.

L’option A (cinquième produit) est déconseillée. L’option C (ne jamais référencer) est un bon état temporaire, mais un mauvais état permanent : elle prive Vox d’un récit naturel d’hôte et la société d’un actif réel.

---

## 1. Ce qu’est Opus aujourd’hui — faits issus du dépôt

Le dépôt `opus-universale` documente :

- un **moteur audio Rust unique** (`vie_dsp`) et une couche produit partagée (`vie_product`) ;
- deux livraisons du même socle : **VIE** et **Opus**, avec des identités, versions et packaging distincts ;
- des adaptateurs **VST3** (Windows) et **AUv3** (Apple), avec une parité de contrats documentée ;
- **55 modules DSP** : oscillateurs, échantillonneurs, modèles physiques, bruits, filtres, effets, midi/contrôle ;
- une banque d’usine de **40 presets** dans huit catégories ;
- un modèle **produit / publication / brouillon / instance DAW**, avec une page **Use** qui n’expose que les commandes choisies par l’auteur ;
- des versions `0.4.0` pour Opus VST3 et AUv3 ; VIE VST3 `0.4.0`, VIE AUv3 `0.2.0` ;
- une qualification hôte encore partielle (Cakewalk Sonar comme premier hôte de référence, hôtes Apple à choisir, passe humaine à effectuer).

### Le point de friction

Le dépôt ne définit pas encore de **promesse publique distincte** entre Opus et VIE. Les deux livraisons partagent le même moteur, les mêmes modules et une grande partie des contrats. La différence actuelle est une différence d’identité, de version et de packaging — pas encore une différence de récit produit.

Tant que cette différence n’est pas claire, exposer les deux noms publiquement créerait une confusion immédiate :

- « Opus » et « VIE » sont-ils deux produits, deux éditions, deux marques ?
- Lequel est l’instrument ? Lequel est l’environnement de création ?
- Pourquoi Vox, qui est déjà un produit audio, aurait-il un cinquième voisin audio ?

C’est la raison principale pour laquelle le site ne doit pas, aujourd’hui, ajouter Opus à sa navigation.

---

## 2. Pourquoi Opus n’est pas un cinquième produit de la suite

La suite Ars Aeterna est organisée par **territoire**, pas par format de livraison :

- Lux travaille l’image en mouvement ;
- Vox travaille le son ;
- Via travaille le vecteur ;
- Nix travaille l’image matricielle.

Opus travaille **le son**, comme Vox. Mais il ne le travaille pas au même endroit :

| Critère | Vox Aetherea | Opus Universale |
| --- | --- | --- |
| Forme | Application desktop complète | Plugin VST3/AUv3 |
| Public | Compositeurs, monteurs son, postproduction | Producteurs et musiciens dans leur DAW |
| Surface | Timeline, mixer, mastering | Graphe modulaire, page Use, automatisation hôte |
| Cycle | Application, projets, formats | Plugin, hôtes, compatibilité, versions |
| Distribution | Application installée | Binaire plugin, validation par hôte |
| Récit | « Du take au master » | « Construire un instrument, le publier, le jouer » |

Un plugin n’a pas le même support, la même qualification, ni le même mode de découverte qu’une application. L’intégrer comme cinquième produit obligerait à expliquer pourquoi la suite passe de quatre territoires à cinq produits dont deux sons, et pourquoi l’un des deux ne s’ouvre pas comme les autres.

**Conclusion :** Opus n’est pas un cinquième territoire. C’est un **satellite audio** — un instrument, pas un studio.

---

## 3. Les trois options

### Option A — Intégrer Opus aux produits

**Description :** Opus devient le cinquième produit de la suite, avec une carte au même niveau que Lux, Vox, Via et Nix.

**Avantages**

- Une seule marque, une seule navigation, un seul récit.
- Mise en avant maximale et cross-sell immédiat depuis Vox.
- Cohérence visuelle facile : le design system est déjà partagé.

**Inconvénients**

- Casse la taxonomie par territoire : deux produits audio, dont un plugin.
- Confusion Vox / Opus / VIE tant que les noms ne sont pas arbitrés.
- Le cycle de support d’un plugin (hôtes, compatibilité, validation) n’est pas celui d’une application.
- La suite promet des « produits complets » ; un plugin est un composant, pas un studio.
- Risque de promettre une maturité que la qualification hôte ne couvre pas encore.

**Verdict : déconseillé aujourd’hui.** Une exception serait possible plus tard, si Opus devenait une application autonome avec un vrai parcours complet — ce n’est pas le cas.

---

### Option B — Une marque séparée, référencée dans Vox

**Description :** Opus garde une identité propre — « Opus Universale », éventuellement sous une collection « Instruments Ars Aeterna » — avec sa page, son mark et son récit. Il n’apparaît pas dans la navigation principale de la suite. Vox le référence comme **instrument compagnon / plugin hébergé**.

**Avantages**

- Préserve la suite à quatre territoires.
- Donne à Opus son propre territoire : producteurs, DAW tiers, instruments modulaires.
- Permet à Vox de raconter naturellement l’hébergement VST3/AUv3 sans devenir « le produit Opus ».
- Laisse le temps d’arbitrer VIE/Opus et de qualifier les hôtes.
- Réutilise le design system sans imposer la même promesse produit.

**Inconvénients**

- Demande un vrai travail de marque (mark, page, ton) et un minimum de preuves.
- Deux noms audio coexistent ; il faut une règle de lecture claire.
- Ajoute un support et une distribution spécifiques.
- Le référencement dans Vox doit rester contextuel, sinon il recrée la confusion d’un cinquième produit.

**Verdict : recommandé, avec des portes de sortie.**

---

### Option C — Ne pas le référencer du tout

**Description :** Opus n’apparaît ni sur le site, ni dans Vox, ni dans la navigation. Il reste un actif interne ou une livraison discrète.

**Avantages**

- Zéro confusion, zéro promesse prématurée.
- Protège la clarté des quatre produits.
- Laisse toute l’attention sur Lux, Vox, Via et Nix.

**Inconvénients**

- Cache un actif réel et différenciant (55 modules, modèle de publication, page Use).
- Prive Vox d’un récit d’hôte et d’un compagnon naturel.
- Ne règle pas le problème de nom VIE/Opus ; il le repousse.
- Si Opus est distribué ailleurs, l’absence de mention devient incohérente.

**Verdict : bon état temporaire, mauvais état permanent.**

---

## 4. Recommandation

### Option B, en trois phases

#### Phase 0 — Maintenant : le silence assumé

Le site public présente **quatre produits**. Aucune page Opus, aucune carte, aucun lien dans la navigation. La page Vox ne mentionne pas Opus.

Cette phase est volontaire. Elle correspond à l’option C, mais avec une intention : préparer la suite, pas oublier l’actif.

**Pourquoi maintenant ?**

- Le nom public n’est pas arbitré entre Opus et VIE.
- La promesse distincte n’est pas encore écrite.
- La qualification hôte n’est pas terminée.
- Le site doit d’abord installer les quatre territoires.

#### Phase 1 — Le lancement satellite

Quand les portes ci-dessous sont franchies :

- Opus obtient une **page dédiée**, avec le même design system mais un mark et un récit propres.
- Il est présenté comme **instrument modulaire**, pas comme cinquième studio.
- Vox reçoit un **bloc contextuel** : « Vox héberge les instruments et effets VST3/AUv3. Opus Universale, l’instrument modulaire d’Ars Aeterna, s’y branche naturellement. »
- Un lien discret apparaît dans le footer, colonne « Instruments », pas dans la navigation principale.
- La page Opus peut vivre à `/opus` ou sur un sous-domaine, selon la stratégie de marque.

#### Phase 2 — La famille Instruments

Si Opus trouve son public, la collection peut s’élargir (Opus, VIE, presets, instruments publiés). Elle reste une **famille satellite**, jamais un cinquième territoire de la suite.

### La règle de marque

- **Ars Aeterna** est la société dédiée à la création, la marque commune.
- **La suite** est l’ensemble des quatre produits-territoires.
- **Opus Universale** est un instrument satellite, éventuellement sous la collection « Instruments Ars Aeterna ».
- **VIE** ne doit pas être exposé publiquement en parallèle d’Opus tant que la différence n’est pas claire. Un seul nom public à la fois.

---

## 5. Portes à franchir avant toute mention publique

| Porte | Critère de sortie |
| --- | --- |
| Nom | Un seul nom public (Opus ou VIE), avec une règle de lecture claire. |
| Promesse | Une phrase qui distingue Opus de Vox et de VIE : instrument modulaire, publication, page Use. |
| Hôte | Qualification dans au moins un hôte Windows et un hôte Apple, avec preuves. |
| Son | Évaluation de qualité sonore et de charge CPU sur des patchs représentatifs. |
| Distribution | Installeur, mise à jour, désinstallation, compatibilité des versions. |
| Support | Documentation utilisateur, limites, procédure de diagnostic. |
| Identité | Wordmark, page, ton, visuels cohérents avec le design system. |
| Site | Bloc Vox, page Opus, footer « Instruments », aucune entrée dans la suite. |

Tant qu’une porte est ouverte, la phase 0 reste la bonne réponse.

---

## 6. Ce que cela change sur le site actuel

**Aujourd’hui**

- Page unique : La suite · La société · Convictions · Contact.
- Quatre produits, quatre territoires.
- Aucune mention d’Opus ni de VIE.
- Le footer ne contient pas de colonne « Instruments ».
- La page Vox raconte l’hébergement VST3/AUv3 sans nommer Opus.

**Après la phase 1**

- La navigation reste à quatre produits.
- La page Vox ajoute un bloc « Compagnon » ou « Instruments hébergés ».
- Une page Opus existe, avec un lien depuis ce bloc et depuis le footer.
- Le footer ajoute une colonne « Instruments ».
- La page Opus précise « instrument satellite — hors suite » ou « collection Instruments ».

**Exemple de copie pour Vox**

> **Instruments hébergés**
> Vox accueille les instruments et effets VST3/AUv3. Opus Universale, l’instrument modulaire d’Ars Aeterna, s’y branche naturellement : un graphe, une page Use, vos automatisations.

**Exemple de copie pour Opus**

> **Opus Universale**
> Un instrument modulaire pour construire, publier et jouer vos propres instruments. VST3 et AUv3. Un satellite Ars Aeterna, pensé pour les DAW.

---

## 7. Décision à prendre

La décision utile n’est pas « aimer Opus ou non ». C’est :

1. **Quel nom public ?** Opus Universale, VIE, ou une collection qui les contient ?
2. **Quelle promesse ?** Instrument modulaire, environnement de création, ou les deux ?
3. **Quel moment ?** Maintenant (phase 0), après qualification (phase 1), ou jamais (option C permanente) ?

**Recommandation finale :** garder le site à quatre produits maintenant. Préparer Opus comme marque satellite et le référencer dans Vox quand les portes sont franchies. Ne pas l’intégrer comme cinquième produit.

---

## Annexe A — Inventaire fonctionnel d’Opus (extrait)

- **Familles :** instrument MIDI, effet audio, effet MIDI.
- **Modules :** 55 modules intégrés (oscillateurs, échantillonneurs, granularité, modèles physiques, bruits, canaux, contrôle, effets).
- **Édition :** graphe de modules, inspecteur, macros, modulation, routage audio/MIDI, undo/redo.
- **Produit :** bibliothèque locale, publications versionnées, brouillon, dérivation, export portable.
- **Use :** page de commandes exposées, sections, valeurs d’instance, automatisation hôte.
- **Hôtes :** VST3 Windows, AUv3 Apple (instrument, effet audio, effet MIDI).
- **État :** instance autonome, ressources relocalisables, diagnostic des médias absents.
- **Formats :** projet JSON v4, presets d’usine (40), banque utilisateur, états hôte.
- **Limites :** qualification hôte partielle, store hors périmètre, génération serveur de plugins autonomes hors périmètre.

## Annexe B — Sources

- `opus-universale/README.md`
- `opus-universale/docs/current-capabilities.md`
- `opus-universale/docs/product-target.md`
- `opus-universale/docs/architecture.md`
- `opus-universale/docs/opus-vst3-vs-auv3.md`
- `opus-universale/docs/host-topology-matrix.md`
- `vox-aetherea/README.md` (hébergement VST3/AUv3)
- `ars-aeterna-design-system/docs/charte-ui.md`
