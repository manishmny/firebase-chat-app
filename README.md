# Chat App

A real-time React chat application powered by Firebase (Authentication, Cloud Firestore, and Storage). Includes sign-in/registration, conversation sidebar, search, message list, and message input.

## Tech Stack

- React 18 + React Router 6
- Firebase Auth, Firestore, Storage
- React Icons

## Getting Started

```bash
npm install
npm start
```

Firebase configuration is read from environment variables in `src/firebase.js`. Set up your local `.env` before running:

```bash
cp .env.example .env   # fill in your Firebase project values
```

Enable Email/Password authentication, Firestore, and Storage in your Firebase project, and restrict the web API key by HTTP referrer in Google Cloud Console.

> `.env` is gitignored — never commit real Firebase credentials.

## Build

```bash
npm run build
```
