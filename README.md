# 🎮 PokeApp

<div align="center">

![Angular](https://img.shields.io/badge/Angular-19%2B-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5%2B-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![PokéAPI](https://img.shields.io/badge/PokéAPI-v2-FFCB05?style=for-the-badge&logo=pokemon&logoColor=white)

Une application Angular moderne pour explorer l'univers Pokémon via la [PokéAPI](https://pokeapi.co/)

[Démo](#) • [Fonctionnalités](#-fonctionnalités) • [Installation](#-installation)

</div>

---

## 📋 À propos

**PokeApp** est une application web développée dans le cadre d'un cours sur les frameworks front-end modernes. Elle illustre l'utilisation d'Angular 19+ et la mise en place de bonnes pratiques de développement, notamment :

- Utilisation de **Standalone Components**
- Gestion asynchrone avec **async/await** et **Observables**
- Typage strict avec **TypeScript**
- Architecture en **services** et **components**

L'application consomme l'API publique [PokéAPI v2](https://pokeapi.co/api/v2) pour afficher des informations détaillées sur les Pokémon.

---

## 🚀 Fonctionnalités

- Lister les Pokémons

---

## 🛠️ Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** : version 18.19+ ou 20.11+ ou 22.0+
- **npm** : version 9.0+ (inclus avec Node.js)
- **Angular CLI** : version 19+

### Vérifier vos versions

```bash
node --version
npm --version
```

---

## 📦 Installation

### 1. Cloner le projet

```bash
git clone https://github.com/votre-username/pokeapp.git
cd pokeapp
```

### 2. Installer Angular CLI (si nécessaire)

```bash
npm install -g @angular/cli@latest
```

### 3. Installer les dépendances

```bash
npm install
```

---

## 🏃 Lancement de l'application

### Mode développement

```bash
ng serve
```

L'application sera accessible sur **http://localhost:4200**

Le serveur se rechargera automatiquement à chaque modification des fichiers source.

### Mode développement avec ouverture automatique

```bash
ng serve --open
```

### Changer le port

```bash
ng serve --port 4300
```

---

## 🔨 Commandes utiles

### Build de production

```bash
ng build
```

### Lancer les tests unitaires

```bash
ng test
```

### Générer un nouveau component

```bash
ng generate component nom-du-component
```

### Générer un nouveau service

```bash
ng generate service nom-du-service
```

---

## 📁 Structure du projet

```
pokeapp/
├── public/              # Images et ressources statiques
├── src/
│   ├── app/
│   │   ├──features
│   │   │   ├── components          # Component réutilisables
│   │   │   ├── models              # Interfaces et types TypeScript
│   │   │   ├── pages               # Pages de l'application
│   │   │   ├── services            # Services métier
│   │   ├── app.component.html/     # Template du component racine
│   │   ├── app.component.scss/     # Styles du component racine
│   │   ├── app.component.spec.ts/  # Test unitaires du component racine
│   │   ├── app.component.ts/       # Component racine
│   │   └── app.routes.ts           # Configuration du routing
│   ├── environments/               # Configuration d'environnement
│   ├── index.html                  # Point d'entrée HTML
│   ├── main.ts                     # Point d'entrée TS
│   └── styles.css                  # Styles globaux
├── angular.json                    # Configuration Angular
├── package.json                    # Dépendances npm & Scripts
└── tsconfig.json                   # Configuration TypeScript
```

---

## 🌐 API utilisée

Cette application consomme la [PokéAPI v2](https://pokeapi.co/api/v2) :

- **Base URL** : `https://pokeapi.co/api/v2`
- **Documentation** : [pokeapi.co/docs/v2](https://pokeapi.co/docs/v2)

---

## 🙏 Remerciements

- [PokéAPI](https://pokeapi.co/) pour l'API publique
- [Angular Team](https://angular.io/) pour le framework
- [The Pokémon Company](https://www.pokemon.com/) pour l'univers Pokémon

---

<div align="center">

Fait avec ❤️ et Angular

</div>