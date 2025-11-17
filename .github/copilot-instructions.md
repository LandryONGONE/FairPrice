# FairPrice - React Native Application

## Project Overview
FairPrice is a mobile application connecting farmers directly with customers, eliminating supermarket intermediaries.

## Progress Tracking
- [x] Create copilot-instructions.md file
- [x] Get project setup information
- [x] Scaffold React Native project
- [x] Customize app for FairPrice
- [x] Install dependencies
- [x] Test and verify

## Technical Stack
- React Native with Expo
- Green and white color scheme with black text
- French language interface
- React Navigation for routing
- Context API for state management

## Features (MVP)
- Farmer product catalogs
- Product listings with emoji icons
- Shopping cart functionality
- Order placement
- No authentication (MVP phase)

## Project Structure
```
FairPrice/
├── src/
│   ├── screens/          # HomeScreen, FarmerCatalogScreen, ProductDetailsScreen, CartScreen
│   ├── context/          # CartContext for shopping cart state
│   ├── data/             # Mock data for farmers and products
│   └── constants/        # Theme colors and styling constants
├── App.js                # Main app with navigation setup
├── package.json
└── app.json
```

## Running the App
1. Install dependencies: `npm install`
2. Start the app: `npm start`
3. Options:
   - Press `a` for Android
   - Press `i` for iOS
   - Press `w` for Web
   - Scan QR code with Expo Go app

## Color Scheme
- Primary: #4CAF50 (Green)
- Background: #FFFFFF (White)
- Text: #000000 (Black)
