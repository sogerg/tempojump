# Statut TempoJump

## 29/12/2026 (soir) — tour sur l'émulateur, prochaine version (sans build)
- Journal : le formulaire et « Nouvelle entrée » étaient SOUS la liste (hors de vue dès quelques séances, « Modifier » semblait ne rien
  faire) ; il prend la place de la liste. « Annuler » demande avant d'effacer une saisie. Nom de chaque champ toujours visible ; vidéo
  jointe retirable ; icônes plus grandes.
- Plans : enregistrés d'eux-mêmes (photo, tracé, repères, nom) ; un « Enregistrer » oublié perdait tout. Suppression d'un plan ajoutée.
  Nom proposé avec la date.
- Arabe choisi DANS l'app (téléphone dans une autre langue) : textes traduits, page restée de gauche à droite. `src/lib/sens.ts` : le
  sens suit la langue de l'app, l'affichage se relance seul. Vu dans les deux sens. Défaut présent dans la 1.1.1 en vente.
- Onglet « Plus » : pastilles, titres et une ligne d'explication par outil. Vu : reco de trois obstacles → journal → plan → relancement.

## 29/12/2026 — fiche Brésil séparée (prochaine version)
`doc/store_listings/pt-BR.md` : « TempoJump: Hipismo e Salto », vocabulaire brésilien (lances, celular). `pt.md` passe au portugais du Portugal.
La locale pt-BR est à créer sur App Store Connect avec la prochaine version, captures comprises (reprises de pt).

Titres de captures refaits dans les 26 fiches (31 signes au plus, vocabulaire de l'app : « foulées » était traduit par « pas » dans
plusieurs langues) ; `captures-canva.csv` régénéré : **images à refaire avec ces titres** pour la prochaine version, pt-BR en plus.
Polonais dans l'app : « foule » (le mot des cavaliers) remplace « cwał » (l'allure) ; vietnamien : un seul mot, « sải phi ».

## 29/12/2026 — Relecture « données jamais perdues » (`master`, sans build)

La 1.1.1 en vente a ces défauts. Corrigés : lecture ratée = montures, séances et plans affichés vides, puis écrasés au premier
ajout (écran « Réessayer », `GardeStockage`) ; contenu abîmé mis de côté ; écritures ratées jamais dites ; écritures croisées ;
double appui = séance notée deux fois ; accès photo refusé ou vidéo non copiée : rien ne se passait ; police illisible = page vide.
Textes en 25 langues, 193 tests. **À voir à l'écran avant le build** : journal (ajout, vidéo), plan, reco → carnet, arabe.

## 14/12/2026 — ✅ 1.1.1 build 22 VALIDÉE le jour même, en vente (soumission c6049f1d ; fusionnée dans `master`, tag v1.1.1)

- **Fiche** : ASO des 29 locales envoyé (« calcul » en fr-FR) ; captures ajoutées en en-GB, en-AU, es-MX et fr-CA,
  absentes depuis la 1.1.0 (Apple y montrait les captures françaises, langue principale).
- **Promo annuelle** : 175 offres d'introduction « première année payée d'avance » du 01/01 au 31/03/2027
  (`docs/scripts/asc-promo-annuel.js`), affichées par le paywall et le bandeau. Texte promotionnel à poser le 01/01
  et à retirer le 01/04 (`doc/store_listings/promo-hiver-2027.json`, rappels posés).
- **App** : clavier (touche OK, champs visibles, éditeur de plan compris), PDF iPhone (couleurs, marges),
  contrastes des boutons et onglets, en-têtes unifiés, texte du journal exact dans les 25 langues, deux-points par
  langue, chiffres et unités en arabe. Tour émulateur fait : clair, sombre, impérial, allemand, arabe ; 187 tests.
- **Non vu sur iPhone** : barre « OK » du clavier, PDF, achat réel avec l'offre (n'existe qu'à partir du 01/01).
- **Version suivante** : fiche pt-BR séparée, titres de captures raccourcis.

## 13/12/2026 — ASO de la prochaine version (1.1.1) : préparation (envoyée le 14/12)
Constat de l'utilisateur : « calcul foulées cheval » ne trouve pas l'app. Vérifié sur la recherche App Store web (`docs/scripts/rang-recherche-app-store.js`).
- **Cause** : « calcul » n'était dans aucun champ indexé FR (nom, sous-titre, mots-clés) et « foulées », « cheval » étaient répétés dans les mots-clés. La description n'est pas indexée. Même défaut dans la plupart des langues.
- Rangs FR avant : foulées de cheval 1, foulées cheval 1, calcul foulées 1 (web ; absent sur le téléphone de l'utilisateur), distance cheval 1, plan parcours cheval 1, contrat de foulées 1 ; ABSENTE : calcul foulées cheval, calcul cheval, parcours cso, reconnaissance cso, cso cheval, saut obstacle cheval, distance obstacles cheval.
- Absente aussi : US « horse course walk », « course walk » ; DE « Galoppsprünge berechnen », « Parcours abgehen » ; ES « trancos caballo » ; IT « calcolo falcate » ; NL « galopsprongen » ; SE « galoppsprång » (termes très peu disputés).
- **Fait** : sous-titres (fr, en, de, es, it, nl, pl, pt) et mots-clés des 29 fiches, aucun mot répété (`scripts/aso-mots-cles-1.1.1.js`, contrôle bloquant), fastlane régénéré. Noms inchangés.
- Ces champs ne changent qu'avec une nouvelle version soumise. Mesurer les mêmes termes 2 semaines après la mise en ligne.
- 225 installations, 1 achat, 0 note au 12/12 : les termes larges (équitation, saut d'obstacles) demandent des avis, pas des mots-clés.
- **Promo annuel** (à trancher : prix, dates) : aucune offre en place. Le paywall n'affiche que `priceString` : une offre d'introduction payante ne s'y verrait pas sans code (prix de la 1re année, puis prix normal).

## 28/10/2026 — 1.1.0 « Reco en marchant » (branche `v1.1-reco`, rien de construit ni d'envoyé)
Spécification : `doc/cahier-des-charges-1.1-reco-en-marchant.md` (§7 : historique séparé et vitesses
300–400 m/min notés « par défaut, à confirmer par l'utilisateur »). Accès : dans Pro comme le reste
(30 jours gérés par l'app puis paywall sur toute l'app) — achats, paywall et TrialContext non touchés.
`version` 1.1.0 ; `buildNumber` (20) et `versionCode` (5) non touchés : ils montent dans un commit à part
au moment du build, comme pour la 1.0.5.

### Fait
- **Domaine** `src/lib/reco.ts` (+ `reco.test.ts`, `storage.reco.test.ts`) : `CourseWalk` (§3.4, + pas
  étalonné de la reco, pas jusqu'à l'arrivée, `terminee`), pas → distance, foulées théoriques/conseillées
  via `stepsToStrides` / `combinationDistance` (non dupliqués ; hauteur = la plus haute des deux barres),
  numérotation 1, 2, 4a/4b/4c (triple au plus), signal court / juste / long à ±30 cm en combinaison,
  longueur totale, temps accordé (`allowedTime`, arrondi à la seconde supérieure), annuler, corriger,
  dupliquer, recalcul pour une autre monture, repères de plan. `lireNombre` (units.ts) : virgule, point,
  « ٫ », chiffres arabo-indiens ; NaN sinon (jamais de nombre tronqué).
- **Stockage** : clé `@cavalier/courseWalks`, relecture tolérante (téléphone venu de la 1.0.5 = liste
  vide, autres données intactes — testé). ⚠️ L'app n'a **aucune sauvegarde/restauration** (ni avant ni
  maintenant) : rien à y inclure ; voir « À trancher ».
- **Écrans** (`src/screens/reco/`, `src/components/reco/`) : accueil → bouton « Reco en marchant »
  (historique), onglet Plus → « Recos » ; démarrer (monture, terrain, Standard/Élite, barème
  300/325/350/375/400 + libre, concours, étalonnage proposé si le pas n'a jamais été enregistré) ;
  marcher (podomètre `Pedometer.watchStepCount` lu à l'appui, correction +/−, Obstacle / élément de
  combinaison, type, hauteur, contrat, note, annuler le dernier avec confirmation, pause, `useKeepAwake`,
  saisie manuelle si refusé/absent ou au choix ; reco enregistrée à chaque obstacle, reprise depuis
  l'historique) ; récapitulatif (longueur, temps, foulées pour une autre monture, édition) ; « Dernier
  regard » plein écran blanc sur noir ; PDF `expo-print` (Imprimer / Partager, notes échappées) ;
  « Placer sur le plan » (repères 1…n posés en haut du plan choisi ou d'une nouvelle photo, éditeur
  ouvert en mode Repères, enregistrés à la fermeture, plan relié à la reco) ; lien vers le journal de
  bord (entrée existante ou créée ; le journal se relit à chaque affichage de l'onglet).
- **Natif** : `expo-sensors`, `expo-keep-awake`, `expo-print` (npx expo install). Plugin expo-sensors avec
  `motionPermission` réel (jamais `false`) ; `NSMotionUsageDescription` dans `locales/<langue>.json`
  (25 langues) ; `ACTIVITY_RECOGNITION` dans app.json. Vérifié par `expo config --type introspect` (le
  prebuild iOS refuse de tourner sous Windows ; copie temporaire supprimée, aucun dossier ios/) :
  4 chaînes d'usage (caméra, micro, photos, mouvements), aucune générique.
- **i18n** : 95 chaînes `reco.*` + 2 `nav.*` dans les 25 langues ; aucun nouveau pluriel (foulées via
  `exercises.strideCount`, déjà complet ; compteurs en forme neutre) ; arabe : nombres, unités et
  « 1 → 2a » isolés LRI/PDI (`src/lib/bidi.ts`), PDF en `dir="rtl"`. Test `recoVue.test.ts` : mêmes clés
  partout, aucune clé brute ni « {{ ».
- **Contrôles** : 178 tests verts, `tsc --noEmit` propre, audit des défauts connus : 0 ligne
  mon-appli-cavalier. `expo-doctor` : 8 paquets en retard d'un patch (expo 57.0.24 → .31, expo-asset,
  image-picker, navigation-bar, screen-orientation, sharing, video, jest-expo) — laissés, voir « À trancher ».

### Tour S24 du 28/10 (APK release local, clé de débogage, paywall neutralisé dans la COPIE E:\b\tj seulement)
- ✅ Gestes 1, 2 (8,5 m / 10 pas → 85 cm), 3 (100 refusé, 362,5 accepté), 7 (tuer/relancer : reco
  « En cours — touche pour reprendre », reprise exacte), 8 (récapitulatif : 37,40 m, 7 s, combinaison
  « Juste : +28 cm (7,37 m conseillés) » ; dernier regard), 9 (aperçu PDF une page, propre ; fermé sans
  imprimer), 11 (entrée « Fontainebleau » créée au journal), 12 (refus → bandeau et saisie manuelle ;
  accepté à la reprise → « Podomètre actif »), 13 (arabe).
- Numérotation 1 / 2a / 2b juste ; +/− de l'éditeur : 20 pas → 17,00 m.
- 🔧 Corrigés (commit suivant, revus au S24) : « -1,0 théoriques » à 0 pas (affichage borné à 0) ;
  en arabe « البداية → 1 » s'affichait « 1 → البداية » (chaque bout isolé, `isolerIntervalle`).
- ✅ Suite du tour (28/10 soir) : 4 (marche RÉELLE par l'utilisateur : reco « Paris », Gege, 22 / 21 /
  38 pas au podomètre, 46,29 m, 8 s, 2 et 5 foulées), 5 (hauteur « 3 » → « Hauteur entre 0,30 et
  2,20 m », « 1,25 » acceptée ; note enregistrée ; défilement en partant du champ de note), 6
  (SCREEN_BRIGHT_WAKE_LOCK au nom de l'app pendant la reco), 10 (nouveau plan depuis la galerie :
  repères 1-3 posés, repère glissé gardé à la réouverture, « Plan : Nouveau plan » sur la reco), 14
  (police 2.0 : tout utilisable, « Annuler le dernier » sur 3 lignes), 15 (impérial : 151 ft 10,4 in,
  383 yd/min). **Tour S24 de la 1.1 complet.**
- Données de test laissées sur le S24 : plan « Nouveau plan » (photo d'écran) relié à « Paris », entrée
  « Fontainebleau » du journal ; recos de test supprimées.
- Le pas enregistré est de 57 cm (pas naturel) : en reco, les cavaliers marchent souvent un pas d'un
  mètre — l'étalonnage doit se faire avec la même foulée que pendant la reco.
- Remarques : 362,5 m/min s'affiche « 363 m/min » (arrondi d'affichage, calcul juste) ; l'app
  masque la barre d'état partout (voulu, App.tsx) ; sur Android l'app s'ouvre sur le paywall
  (essai Play) : neutraliser `SubscriptionGate` dans la copie de build pour le tour.

### Gestes S24 (APK local, mémoire « build-android-local » ; Expo Go n'ouvre plus le SDK 57)
1. Installer l'APK local, ouvrir l'app : bouton « Reco en marchant » sous la carte d'accueil, ligne
   « Recos » dans Plus.
2. « Nouvelle reco » sur un téléphone jamais étalonné : la carte d'étalonnage apparaît ; taper « 8,5 »
   (virgule) dans la distance et « 10 » dans les pas → « Pas mesuré : 85 cm » ; enregistrer.
3. Barème « Autre » : taper « 362,5 » (virgule) → accepté ; « 100 » → message de plage, bouton grisé.
4. Commencer : accepter l'autorisation « Activité physique » ; **marcher réellement** (à faire par
   l'utilisateur) une vingtaine de pas, vérifier que le compteur monte, appuyer « Obstacle », puis
   « Élément suivant de la combinaison » → numéros 1, 2a, 2b ; corriger +/− ; « Pause » : le compteur ne
   bouge plus en marchant ; « Reprendre ».
5. Toucher un obstacle relevé : hauteur « 1,25 » (virgule) acceptée, « 3 » refusée (message) ; contrat
   +/− ; note longue ; faire défiler en partant du champ de note (mémoire « champ de saisie qui bloque
   le défilement »).
6. Écran allumé : laisser le téléphone posé 2 min pendant la reco → l'écran ne s'éteint pas.
7. Tuer l'app pendant une reco, relancer → Plus → Recos : la reco est « En cours », la rouvrir, les
   obstacles sont là ; terminer.
8. Récapitulatif : changer de monture → foulées recalculées ; « Dernier regard » plein écran lisible.
9. PDF : « Imprimer » → « Enregistrer au format PDF » seulement (ne jamais lire ni capturer la feuille
   de partage) ; ouvrir le PDF : tableau complet, une note contenant « < & » affichée telle quelle.
10. « Placer sur le plan » → plan existant : éditeur en mode Repères avec 1…n en haut, glisser, fermer,
    rouvrir le plan : repères enregistrés ; idem avec « Nouveau plan (photo) ».
11. « Lier au journal de bord » → « Créer une entrée » : l'onglet Journal la montre.
12. Refus de l'autorisation (Réglages Android → Applis → TempoJump → Autorisations → Activité physique
    → Refuser), relancer une reco → message « refusé », champ « Pas comptés » (taper « 24 »),
    « Obstacle » fonctionne.
13. Arabe (Réglages → Langue) : « 1 → 2 », distances et « 22,5 m » restent de gauche à droite dans la
    marche, le récapitulatif, le dernier regard et le PDF.
14. Police système au maximum : gros boutons, compteur, dernier regard sans texte coupé.
15. Unités impériales : distances en ft/in, hauteur en ft, vitesse en yd/min.
Puis TestFlight sur l'iPhone de Marie : fenêtre « Mouvements et forme » en français ET dans une autre
langue, podomètre iOS réel (CMPedometer livre ses comptes par paquets de quelques secondes : vérifier
que la correction +/− suffit).

### Reste (après validation — rien de cela n'est écrit)
- ~~Fiche ASO à refaire~~ → faite le 28/10, voir « Fiche 1.1 » ci-dessous ; restent les captures.
- buildNumber 21 (et versionCode) dans un commit à part au moment du build, sur ordre.

### Fiche 1.1 (28/10, rien d'envoyé à App Store Connect)
Lus en entier avant d'écrire : règle permanente ASO, `GUIDE_SCREENSHOT.md`, `GUIDE_STORE_LISTING.md`,
`procedure/canva-screenshots.md`, `NICHES_V8.md`.
- **Description** (29 fiches : 25 langues + en-GB, en-AU, es-MX, fr-CA) : bloc « Reco en marchant » inséré
  en tête des fonctions (marcher le parcours, podomètre, foulées pour SA monture, combinaisons
  courte/juste/longue, contrat et notes, longueur et temps accordé, liste des recos, dernier regard, PDF,
  plan photographié), vocabulaire des libellés de l'app (`reco.*`). Paragraphe 30 jours (2.3.2),
  résiliation, sections Android et liens EULA/confidentialité inchangés. Description iOS la plus longue :
  2 569 car. avec les liens (el).
- **Texte promotionnel** réécrit pour la reco (29 fiches, ≤ 170, 30 jours gardés).
- **Nouveautés 1.1.0** : `doc/store_listings/nouveautes-1.1.0.json` (29 locales ASC), par
  `node scripts/gen-nouveautes-1.1.0.js` (libellés réels « {reco} » / « {last} » lus dans l'app).
- **Nom, sous-titre, mots-clés : NON changés.** `NICHES_V8.md` n'a aucun volume pour l'équitation
  (ni course walk, ni striding, ni show jumping) ; règle « hors V8 = pas tranché ». Donc pages produit
  non concernées par un changement de mots-clés. **Proposition à valider par une recherche ASO
  (volumes à trouver)** : EN remplacer « rider » par « walk » ou « pedometer » dans les mots-clés (le
  sous-titre « Related Distances & Courses » couvre déjà « course ») ; FR ajouter « reco » ou
  « reconnaissance » à la place de « poney » ; DE « Begehung ». Si on les change : soumettre la version
  seule, pages produit après validation.
- **Captures : 6** (5 + la reco en tête), justification écran par écran et prompt Gemini dans
  `doc/SCREENSHOT_PROMPTS.md`. Titres de la capture 1 : section « Screenshots Text » des 29 `.md`
  (≤ 38 car., aucun mot du nom/sous-titre de la langue, contrôlé). CSV Canva créé :
  `doc/store_listings/captures-canva.csv` (`node scripts/gen-csv-captures.js`, BOM, 25 langues × 6).
  `build-fastlane-metadata.js` : contrôle des variantes passé à 6 titres, écran résultat = 3.
- **Contrôles** (script, 28/10) : limites nom/sous-titre/mots-clés/promo/description sur les 29 fiches
  iOS et 29 Android ; aucun « gratuit/free » dans nom, sous-titre, mots-clés ; aucune autre plateforme
  dans la fiche iOS ; aucune mention d'Apple dans les descriptions Android ; liens EULA/confidentialité
  présents ; nom/sous-titre/mots-clés identiques avant/après (`git diff`).
- ⚠️ Défauts ANCIENS relevés, non corrigés (les 5 captures existantes sont déjà fabriquées) : titres
  de captures qui reprennent un mot du nom/sous-titre dans 21 fiches (ex. FR « Calcule tes Foulées »,
  « Dessine ton Plan de Parcours ») ; deux titres > 38 car. (fi capture 3 : 39, vi capture 3 : 42).
  À réécrire si on refait les 5 anciens designs.

**À faire par l'utilisateur** : générer l'UI de la capture 1 avec Gemini (prompt ci-dessus), l'assembler
dans Canva (calque titre nommé `screenshot1`), « Créer en masse » avec la colonne `screenshot1` du CSV,
ranger en `1.png` et décaler les anciennes en `2..6.png` (archiver d'abord), titre arabe en RTL
(procédure § 9) ; puis `node scripts/build-fastlane-metadata.js` et envoi sur ordre.

### À trancher
1. **Historique séparé** et **vitesses 300–400 m/min (libre 150–600, défaut 350)** : appliqués par
   défaut, à confirmer (cahier §7).
2. **Sauvegarde/restauration** : l'app n'en a pas ; les recos (comme les plans, le journal, les
   montures) ne survivent pas à une réinstallation. À créer un jour pour toutes les données ?
3. **expo-doctor** : 8 patchs en retard. Les monter (`npx expo install --check`) touche expo et peut
   faire monter expo-modules-jsi (patch-package `patches/expo-modules-jsi+57.1.0.patch`) : à faire en
   connaissance de cause avant le build, pas dans cette branche sans essai.
4. **Hauteur d'un intervalle** : la plus haute des deux barres sert à l'allocation fixe ; sans hauteur
   saisie, allocation « amplitude » (barres < 1,15 m). Tolérance court/long en combinaison : 30 cm.
5. **Contrat** stocké en nombre de foulées (« 5 ») ; un qualificatif (« tenues ») va dans la note.
6. Android : pas en ligne tant que Google Play est bloqué ; `ACTIVITY_RECOGNITION` prête.

## 17/10/2026 matin — chaînes d'autorisation traduites (OUBLIÉES dans la 1.0.4)
- Le build 19 (1.0.4, en vérification) est parti avec les textes caméra / micro / photos en français seulement : point du
  dashboard non traité avant le build. Corrigé dans le code pour la PROCHAINE version : `locales/<langue>.json` (25 langues,
  clé `ios` dans le fichier), `expo.locales` en chemins texte, `CFBundleAllowMixedLocalizations` ; 0 chaîne générique.
- À la prochaine version : passer en 1.0.5 (la 1.0.4 est en vérification), vérifier la fenêtre d'autorisation dans une
  autre langue que le français sur l'iPhone de Marie (TestFlight).

## 09/10/2026 — Restes de gabarit (audit 4.3)
Avis in-app réécrit propre à l'app (09/10) : `src/lib/ratingPrompt.ts` (règles, + `ratingPrompt.test.ts`, 12 cas), `src/lib/rating.ts` (natif), stockage par `loadRatingPromptState` / `saveRatingPromptState` dans `src/lib/storage.ts` (clé `@cavalier/ratingPrompt`) ; moment inchangé (nouvelle séance au carnet) ; comportement inchangé. Médias retirés : 12 restes non référencés de `assets/` (bouton menu icone, cavalier jump icon, cheval-filigrane, horse-head…svgrepo.svg, icone pente descendante/montante, icone plat, icone-strideOn, splash-icon, sreenshot amelioré, tempojump-icon, tete cheval icone ; leurs remplaçants renommés restent).

1.0.3 (build 18) en vente sur l'App Store. Google Play : compte développeur bloqué, rien ne part.
Ce fichier est né le 28/09/2026. Avant cette date, l'historique est dans les messages de commit.

## 08/10/2026 — Avis in-app (prochaine version, après la 1.0.3 build 18 en vente)
Procédure `docs/procedure/avis-in-app.md`. Ni version ni buildNumber touchés, aucun build.
- Aucun mécanisme équivalent avant (ni demande d'avis ni lien de notation ; l'app n'a pas de rappels).
- **Moment de satisfaction** = nouvelle séance enregistrée au carnet (`src/screens/JournalScreen.tsx`,
  `handleSaveEntry`, hors retouche d'une séance existante). Demande native (`expo-store-review` ~57.0.3)
  seulement après 3 moments, 2 jours depuis la première ouverture (notée dans `App.tsx`, `AppContent`),
  120 jours entre deux demandes. Jamais sur le paywall (le carnet n'est accessible qu'hors paywall).
  Décision pure testée : `src/lib/avisDecision.ts` (+ `.test.ts`) ; AsyncStorage `@cavalier/avis`
  (`src/lib/avis.ts`).
- **Ligne « Noter l'app »** dans Réglages, sous « Langue » (même style de ligne), clé `settings.rateApp`
  en 25 langues. iOS : `https://apps.apple.com/app/id6789875302?action=write-review` ; Android : fiche
  Play `com.sogerg.monappcavalier`.
- Module natif : effet au prochain build. À vérifier sur appareil : la fenêtre native n'apparaît pas en
  TestFlight (normal), le lien ouvre le store.

## 28/09/2026 — variantes régionales de fiche (prêtes, partent avec la prochaine version)

Procédure `docs/procedure/variantes-regionales-fiche.md`. Quatre fiches
`doc/store_listings/{en-GB,en-AU,es-MX,fr-CA}.md`, même schéma que les 25 langues (sections
Android comprises) ; `scripts/build-fastlane-metadata.js` les connaît (`VARIANTES`) et les écrit :
iOS `fastlane/metadata/<locale>/` (nom, sous-titre, mots-clés, promo, description + URL
confidentialité/support/marketing reprises de la mère), Android
`fastlane/metadata/android/{en-GB,en-AU,es-419,fr-CA}/` (titre, courte, longue avec les
paragraphes Play). **Contrôle bloquant propre aux variantes** : paragraphe IMPORTANT (30 jours),
paragraphe de résiliation et les deux sections Android identiques mot pour mot à la langue mère ;
limites ; mots-clés (pas de mot du nom/sous-titre, pas de copie de la mère) ; titres de captures.
Relancé : les 25 langues existantes ressortent identiques (`git status` propre).

| Locale (iOS / Play) | Mère | Ce qui change |
|---|---|---|
| en-GB / en-GB | en | sous-titre « Showjumping Distances & Poles », treble, upright, the going, instructor, colours, metres/yards and feet |
| en-AU / en-AU | en | même sous-titre, gridwork, jumps, metres |
| es-MX / es-419 | es | sous-titre « Salto Ecuestre y Recorridos », trancos, ingresa, piso, video, hípica |
| fr-CA / fr-CA | fr | sous-titre « Saut d'obstacles & distances », liste de vérification, parcours, carnet d'entraînement (contenu générique : vaut au Québec) |

Écartée : **en-CA** (pas de vocabulaire équestre canadien distinct de l'anglais américain : ce
serait une copie). Titres de captures : dans chaque `.md` (section « Screenshots Text ») — ce
dépôt n'a pas de CSV Canva ; les captures de la langue mère conviennent (aucun dossier
`doc/store_screenshots_apple/<variante>`, donc rien de copié).

**Envoi** : la 1.0.3 en vente n'accepte pas de nouvelle locale → iOS avec la **prochaine
version** (celle du build qui retire la chaîne Face ID) ; Android le jour où le compte Play revient.

## 28/09/2026 — fiche Android séparée, balayage

### Fait

- **Générateur de fiche** (`scripts/build-fastlane-metadata.js`) : chaque
  `doc/store_listings/{lang}.md` (25 langues) porte deux sections Android, « Android Trial
  Paragraph » et « Android Subscription Paragraph ». Dans `fastlane/metadata/android/*/full_description.txt`
  **seulement**, elles remplacent le paragraphe IMPORTANT (30 jours gérés par l'app) et le dernier
  (résiliation dans le compte Apple) : essai porté par Google Play, résiliation dans Google Play.
  La durée de l'essai Play n'est pas écrite (elle se règle dans la Play Console). Le script
  s'arrête si une fiche sort du schéma ou si le texte Android nomme encore Apple.
  **iOS inchangé** : `diff -r` des métadonnées et captures iOS avant/après = identiques.
- **Chaîne Face ID générique retirée** : `expo-secure-store` ajoutait
  `NSFaceIDUsageDescription` = « Allow $(PRODUCT_NAME) to access your Face ID biometric data. »
  sans aucune biométrie dans l'app. `faceIDPermission: false` → introspect : 0 chaîne générique.
  Le build 18 en vente la porte encore ; corrigé au prochain build.
- **`npm test` réparé** : jest-expo 57 exige `@react-native/jest-preset` (ajouté, 0.86.3).
  31 tests verts. `tsc --noEmit` propre, `expo export --platform android` OK.
- `toFixed` : aucun d'affichage (seul le repli annoté de `src/lib/units.ts`).

### Écarts notés, à trancher

- **Chaînes d'usage en français seulement** (caméra, micro, photos) pour une app en 25 langues :
  un utilisateur anglais ou japonais voit la demande d'autorisation en français. Recommandation :
  au prochain build, `expo.locales` dans `app.json` avec un `InfoPlist` traduit par langue
  (clés `NSCameraUsageDescription`, `NSMicrophoneUsageDescription`,
  `NSPhotoLibraryUsageDescription`) et une chaîne anglaise par défaut dans le plugin.
- **expo-doctor** : 4 paquets en retard d'un patch (expo 57.0.24→.25, expo-image-picker,
  expo-sharing, expo-video). Laissés tels quels pour que `master` reste le build 18 ; à passer
  avec `npx expo install --check` au prochain build.
- Rappels (mémoire `tempojump-mois-gratuit-sequence`) : retirer l'offre d'introduction Apple
  seulement après mise en ligne ; le jour où Play revient, relancer
  `node scripts/build-fastlane-metadata.js` puis vérifier la fiche Android avant tout envoi.

## 31/12/2026 — PDF en arabe et en hébreu
- 🐞 Une adresse, un téléphone ou une mesure en lettres latines s’emmêlait à l’impression (« rue des Lilas, 38000 Grenoble 12 », « C° 35 »). `ordreLatin` isole ces morceaux juste avant l’impression, seulement si la page va de droite à gauche. Reste : relancer les tests et regarder un PDF arabe avant le prochain build.
