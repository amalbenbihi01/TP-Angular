# TP Angular - Séance 5 (`tp-angular-seance-5`)

Ce projet correspond au TP du **19/12/2026** portant sur la création d'un formulaire avec les **Signals Angular** (`signal()` et `model()`) et la mise en place du routage vers `/formulaire`.

## 🎯 Notions abordées

* **Composant standalone (`ContactForm`)** : composant autonome sans `NgModule`.
* **`signal('')`** : gestion de l'état réactif du champ `email`.
* **`model('')`** : signal bidirectionnel utilisé pour le champ `nom`.
* **Bindings Angular** :
  * `[value]="email()"` et `[value]="nom()"` pour refléter la valeur des signaux dans le DOM.
  * `(input)` pour mettre à jour les signaux lors de la saisie utilisateur.
  * `(submit)` pour intercepter la soumission du formulaire (`event.preventDefault()`) et afficher le récapitulatif du profil.
* **Angular Router** :
  * Route `/` : page d'accueil (`Home`) avec un lien vers le formulaire.
  * Route `/formulaire` : affichage du composant `ContactForm`.

## 💻 Démarrage

```bash
npm install
npm start
```

Ouvrez ensuite [http://localhost:4200](http://localhost:4200) dans votre navigateur.

## 🛠️ Build et tests

```bash
# Compiler le projet
npm run build

# Lancer les tests unitaires (Vitest)
npm test
```
