# TP-Angular

Ce dépôt regroupe les travaux pratiques et projets d'apprentissage réalisés avec le framework **Angular** (version 21).

Le dépôt regroupe les séances et modules correspondant aux étapes clés de l'apprentissage des concepts fondamentaux et modernes d'Angular.

---

## 📁 Structure du dépôt

```text
TP-Angular/
├── seance-1/          # Découverte d'Angular, composants standalone, Header & Footer
├── seance-2/          # Data Binding, listes & conditions, application "TaskFlow" (SSR)
├── seance-3/          # Réactivité moderne avec les Signals (signal, computed, update, set) (SSR)
├── seance-4/          # Service @Injectable PanierService & composants template MaterialPro
├── seance-5/          # Formulaire avec Signals (signal(), model()) et routing (/formulaire)
├── .gitignore         # Fichier d'exclusion Git global
└── README.md          # Documentation principale du dépôt
```

---

## 🚀 Présentation des séances

### 🔹 Séance 1 : `tp-angular-seance-1`
* **Objectifs :**
  * Prise en main de l'environnement Angular et du CLI.
  * Architecture en **composants standalone** (sans `NgModule`).
  * Création et imbrication de composants (`Header`, `Footer`).
  * Utilisation de `RouterOutlet` et structuration de base.

### 🔹 Séance 2 : `tp-angular-seance-2`
* **Objectifs :**
  * Maîtrise du **Data Binding** (interpolation, property binding, event binding).
  * Manipulation des nouvelles syntaxes de flux de contrôle Angular (`@for`, `@empty`).
  * Création d'une application de gestion de tâches (**TaskFlow**) avec ajout, modification dynamique et réinitialisation de liste.
  * Prise en charge du rendu côté serveur (**SSR** avec Express et `@angular/ssr`).

### 🔹 Séance 3 : `tp-angular-seance-3`
* **Objectifs :**
  * Introduction à la réactivité moderne basée sur les **Signals Angular** (`@angular/core`).
  * Utilisation des primitives de signal :
    * `signal()` : État réactif modifiable.
    * `computed()` : Valeurs dérivées recalculées automatiquement.
    * `update()` et `set()` : Mutations immutables et directes de l'état.
  * Interface de démonstration interactive (compteur réactif, double calculé).
  * Prise en charge du rendu côté serveur (**SSR**).

### 🔹 Séance 4 : Services (`PanierService`) & Template MaterialPro
* **Objectifs :**
  * Création et injection d'un service Angular (`@Injectable({ providedIn: 'root' })`) avec `PanierService` (`ajouter`, `vider`).
  * Intégration de composants dans le template **MaterialPro** (Angular Material & Tabler Icons) :
    * `FullComponent` & `HeaderComponent` : mise en page principale (header, sidenav, footer).
    * `StarterComponent` : catalogue de produits et gestion interactive du panier.

### 🔹 Séance 5 : `tp-angular-seance-5`
* **Objectifs :**
  * Création d'un formulaire réactif (« Créer un profil ») avec le composant standalone `ContactForm`.
  * Gestion d'état avec `signal('')` (email) et `model('')` (nom).
  * Bindings Angular : `[value]`, `(input)` et `(submit)`.
  * Mise en place du routage Angular (`/` vers `Home`, `/formulaire` vers `ContactForm`).

---

## 🛠️ Prérequis

* **Node.js** : version `20.x` ou supérieure (testé avec Node v24)
* **npm** : version `10.x` ou supérieure
* **Angular CLI** (optionnel en global) : `npm install -g @angular/cli`

---

## 💻 Installation et démarrage

Chaque séance est un projet Angular indépendant. Pour lancer l'un des projets :

1. **Accédez au dossier de la séance souhaitée :**
   ```bash
   cd seance-1
   # ou
   cd seance-2
   # ou
   cd seance-3
   # ou
   cd seance-5
   ```

2. **Installez les dépendances :**
   ```bash
   npm install
   ```

3. **Lancez le serveur de développement :**
   ```bash
   npm start
   ```

4. **Accédez à l'application dans votre navigateur :**
   Ouvrez [http://localhost:4200](http://localhost:4200).

---

## 📦 Scripts disponibles par séance

Dans chaque dossier de séance, les scripts suivants sont disponibles :

* `npm start` : Démarre le serveur local de développement (`ng serve`).
* `npm run build` : Compile le projet pour la production dans le dossier `dist/`.
* `npm test` : Lance la suite de tests unitaires.
* `npm run serve:ssr:<nom-du-projet>` *(séances 2 et 3)* : Démarre le serveur Node SSR après un build de production.
