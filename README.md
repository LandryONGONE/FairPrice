# FairPrice

Application mobile React Native permettant aux agriculteurs de vendre directement leurs produits aux clients sans intermédiaire.

## Description

FairPrice connecte directement les fermiers locaux avec les clients, permettant aux agriculteurs de mieux gagner leur vie en évitant les conditions des supermarchés.

## Fonctionnalités (MVP)

- 🧑‍🌾 Liste des fermiers locaux
- 📦 Catalogues de produits par fermier
- 🛒 Panier d'achat
- 💰 Passage de commande
- 🎨 Interface en français avec design vert et blanc

## Technologies

- React Native
- Expo
- React Navigation
- Context API pour la gestion d'état

## Installation

1. Installer les dépendances:
```bash
npm install
```

2. Lancer l'application:
```bash
npm start
```

3. Options de lancement:
- Appuyez sur `a` pour Android
- Appuyez sur `i` pour iOS
- Appuyez sur `w` pour Web
- Scannez le QR code avec l'app Expo Go sur votre téléphone

## Structure du projet

```
FairPrice/
├── src/
│   ├── screens/          # Écrans de l'application
│   ├── context/          # Context API (CartContext)
│   ├── data/             # Données mockées
│   └── constants/        # Thème et constantes
├── App.js                # Point d'entrée
├── package.json
└── app.json
```

## Note

Ceci est un MVP sans authentification pour tester le design et les fonctionnalités de base.
