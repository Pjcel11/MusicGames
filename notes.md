# Catalogue des jeux musicaux

## Formats de partie

Les pages de jeu proposent quatre modes communs :

- **Théorie** : consulter la notion musicale et les règles de l'exercice.
- **Apprentissage** : pas de chronomètre, correction immédiate et explication en cas d'erreur.
- **Défi** : répondre à une série de dix questions, puis consulter son score.
- **Survie** : répondre le plus possible en 60 secondes ; une erreur met fin à la partie et affiche le bilan.

Le catalogue comporte 14 jeux. Les niveaux indiqués sont des propositions de progression. Les banques de questions varient selon le jeu.

## 1. Rythme

### Reconnaître les figures
- **Niveau** : facile, première étape.
- **Concept** : ronde = 4 temps, blanche = 2, noire = 1, croche = 1/2.
- **Règle** : reconnaître le symbole de la figure avant d'apprendre les silences équivalents. Le tableau est dans la théorie du jeu.

### Associer figures et silences
- **Niveau** : facile, après la reconnaissance des figures.
- **Concept** : chaque figure possède un silence de même durée : pause, demi-pause, soupir et demi-soupir.
- **Règle** : associer la figure affichée au silence équivalent. Le tableau complet apparaît dans la théorie.

### Lire un rythme
- **Concept** : lire les durées et les silences dans l'ordre, en gardant une pulsation régulière.
- **Règle** : lire le motif affiché et choisir sa transcription. Une banque de 15 motifs évite les répétitions avant que chaque motif soit proposé.

### Reproduire un rythme
- **Concept** : ressentir la pulsation et distinguer les durées.
- **Règle** : écouter le motif, lancer un compte à rebours de quatre pulsations, puis taper avec Espace ou le bouton. Une transcription simplifiée apparaît pendant la réponse.

### Reconnaître les figures
- **Concept** : distinguer la noire, la blanche et la croche par leur durée.
- **Règle** : choisir le nom de la figure affichée ou entendue parmi plusieurs réponses.

### Dictée rythmique
- **Concept** : traduire des durées entendues en figures rythmiques.
- **Règle** : écouter un motif et sélectionner sa transcription. La banque contient 12 motifs et se trouve dans `Rythme/rythmes.js`.

#### Ajouter des questions rythmiques

Les questions des cinq jeux rythmiques sont dans `Rythme/rythmes.js`; on peut modifier ce fichier sans toucher à `game.js`. Chaque tableau correspond à l'identifiant indiqué, par exemple `"lire-rythme"`.

Pour un QCM de lecture, dupliquez une entrée de ce type et modifiez le motif, les choix et la correction :

```js
{ prompt: "Comment lire ce motif ?", visual: "♩ ♪♪", choices: ["Noire, deux croches", "Deux blanches", "Quatre noires"], answer: 0, explanation: "Une noire suivie de deux croches." }
```

`answer` est l'index du choix correct, en commençant à zéro. Pour une dictée, ajoutez `type: "rhythm-listen"` et le tableau `pattern`; pour la reproduction, utilisez `type: "rhythm-copy"` et `pattern`. Dans `pattern`, `1` représente une pulsation et `0.5` une demi-pulsation.

## 2. Notes et clavier

### Retrouver une note sur la portée
- **Niveau** : facile, clé de sol.
- **Concept** : les cinq lignes sont mi, sol, si, ré, fa ; les interlignes sont fa, la, do, mi.
- **Règle** : nommer la note indiquée sur la portée à cinq lignes.

### Retrouver une note en notation américaine
- **Niveau** : facile.
- **Concept** : A–G correspondent à la, si, do, ré, mi, fa, sol.
- **Règle** : associer la lettre affichée à son nom français par un QCM de trois choix.

### Retrouver une note en notation américaine
- **Niveau** : facile.
- **Concept** : A–G correspondent à la, si, do, ré, mi, fa, sol.
- **Règle** : associer la lettre affichée à son nom français par un QCM de trois choix.

### Écrire une note sur la portée
- **Niveaux prévus** : facile en clé de sol ; moyen en clé de fa ; difficile avec une clé d'ut aléatoire.
- **Concept** : associer le nom d'une note à sa hauteur sur cinq lignes.
- **Règle** : glisser la note demandée sur sa position, ou cliquer sur la portée. Les séries actuelles utilisent la clé de sol.

### Retrouver une note sur le clavier
- **Niveau** : moyen.
- **Concept** : faire correspondre une hauteur à une touche du piano sur deux octaves.
- **Règle** : sélectionner la touche demandée. Les noms sont visibles en apprentissage et masqués en défi et en survie.
- **Piste d'évolution** : permettre de répondre avec un clavier MIDI connecté à l'ordinateur.

## 3. Tonalités et armures

### Ordre des dièses et des bémols
- **Niveau** : facile en apprentissage ; moyen en compétition.
- **Concept** : les dièses suivent fa, do, sol, ré, la, mi, si ; les bémols suivent l'ordre inverse.
- **Règle** : utiliser les flèches pour naviguer dans le cycle et placer l'altération demandée.

### Reconnaître une gamme à son armure
- **Niveaux** : facile en majeur ; moyen en mineur et pour les relatives.
- **Concept** : le nombre et le type d'altérations de l'armure permettent d'identifier une tonalité. Une tonalité majeure et sa relative mineure partagent la même armure.
- **Règle** : choisir la gamme correspondant à l'armure affichée. Variante inversée : choisir l'armure correspondant à la gamme. Ajouter un QCM sans chronomètre pour identifier les relatives.

## 4. Intervalles

### Écrire l'écart entre deux notes
- **Niveaux** : facile en do majeur ; moyen avec des gammes comportant quelques bémols.
- **Concept** : un intervalle mesure la distance entre deux notes et indique un mouvement ascendant ou descendant.
- **Règle** : lire les deux notes sur la portée et identifier l'intervalle ainsi que sa direction.

## 5. Écoute

### Dictée mélodique
- **Niveau** : facile en do majeur ; moyen avec choix d'autres gammes.
- **Concept** : reconnaître la hauteur des notes à l'oreille en s'aidant d'une référence.
- **Règle** : la note de référence peut être réécoutée à chaque question en apprentissage ; elle apparaît uniquement au début en défi et en survie. Les notes jouées durent plus longtemps.
- **Progression** : la banque actuelle contient 12 notes, ce qui évite les répétitions dans un défi de dix questions.

### Reconnaître des intervalles à l'oreille
- **Niveau** : difficile.
- **Concept** : identifier la distance entre deux notes entendues, sans s'appuyer uniquement sur leur représentation écrite.
- **Règle** : écouter deux notes et nommer l'intervalle et sa direction. La progression actuelle va de la seconde à l'octave, y compris les intervalles mineurs et le triton.