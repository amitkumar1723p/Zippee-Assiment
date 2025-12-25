# Nearby Places Map App

## Overview
This project is a simple Nearby Places Map application built using
React Native for UI and Android Native (Kotlin) for location and data handling.

The main goal of this assignment is to demonstrate clean architecture,
proper separation of concerns, and Android MVVM integration with React Native
using a Native Module.

---

## Architecture Overview

### React Native (UI Layer)
- Handles only UI rendering
- Displays Google Map using react-native-maps
- Shows markers for nearby places
- On marker tap, shows place name and distance
- No business logic or location handling in React Native

---

### Android Native (MVVM Architecture)

#### Model
- `Place`
- Represents a nearby place with name, coordinates, and distance

#### Repository
- `LocationRepository`
- Handles:
  - Current (mock) location
  - Fetching nearby places (mock data)
  - Distance calculation
- All data operations are asynchronous

#### ViewModel
- `MainViewModel`
- Manages UI state
- Calls repository functions
- Keeps business logic separate from UI

---

### Native Module Bridge
- Android Native Module exposes nearby places data to React Native
- React Native receives plain JSON data
- Ensures React Native remains UI-only

---

## Error Handling
- Async operations only (no blocking calls)
- Designed to handle:
  - Location permission denial
  - Location services disabled (can be extended)

---

## Tech Stack
- React Native (JSX)
- Android (Kotlin)
- MVVM Architecture
- Google Maps SDK (Android)

---

## Notes
- Mock location and mock nearby places are used for simplicity
- Focus of the assignment is architecture and native integration

---

## APK
The debug APK for this assignment is attached in the GitHub Releases section.
