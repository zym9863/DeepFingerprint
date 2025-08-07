# Deep Fingerprint

English | [中文](./README.md)

A poetic emotional recording and resonance application, inspired by the song "Fingerprint" with the lyrics: "The more carefully you look, the more it hurts, deep fingerprints left in the heart of everyone you've loved, warming the heart."

## 🌟 Key Features

### Memory Fingerprint
This is an anonymous emotional recording and resonance space. Users can write down stories about "almost fate", unspoken emotions, or unforgettable people. These records will be sealed as unique "fingerprints".

- 📝 Record your emotional stories
- 🎭 Choose emotional colors (Nostalgia, Regret, Longing, Bittersweet, Melancholy)
- 🔒 Choose private storage or anonymous sharing to public space

### The Echo Mailbox
A "time mailbox" for letters to the past that are never sent. Users can write letters to their past selves or that special someone, freely expressing emotions suppressed because "maturity seems to require dishonesty".

- 💌 Write letters to your past self, that special someone, or unknown distant places
- 🎈 Smart system matching similar emotional echoes
- 💝 Let you know you're not alone

### Echo Gallery
Listen to others' stories and find resonance here. Each fingerprint is a real emotion, and perhaps you'll find your own reflection here.

- 🌈 Browse public emotional fingerprints
- ❤️ Light up resonance for stories that touch you
- 🎯 Filter and view by emotional type

### My Traces
Manage all your memory fingerprints and letters, view the emotional traces you've left behind.

- 📚 View all private and public fingerprints
- 📮 Review letters you've written
- 📊 Statistics of your emotional records

## 🚀 Quick Start

### Install Dependencies
```bash
pnpm install
```

### Development Mode
```bash
pnpm dev
```
The application will start at http://localhost:5173

### Build Production Version
```bash
pnpm build
```

### Preview Production Version
```bash
pnpm preview
```

## 🛠 Tech Stack

- **Framework**: Svelte 5
- **Language**: TypeScript
- **Build Tool**: Vite
- **Package Manager**: pnpm
- **Styling**: CSS with gradients
- **Storage**: LocalStorage (local storage)
- **Utilities**: 
  - date-fns (date processing)
  - nanoid (ID generation)
  - uuid (UUID generation)

## 📂 Project Structure

```
src/
├── components/          # Components
│   ├── Navigation.svelte       # Navigation bar
│   ├── Home.svelte            # Homepage
│   ├── MemoryFingerprint.svelte # Memory fingerprint
│   ├── EchoMailbox.svelte     # Echo mailbox
│   ├── EchoGallery.svelte     # Echo gallery
│   └── MyTraces.svelte        # My traces
├── stores/              # State management
│   └── index.ts              # Svelte stores
├── types/               # Type definitions
│   └── index.ts              # TypeScript types
├── App.svelte          # Main app component
├── main.ts             # App entry point
└── app.css             # Global styles
```

## 🎨 Design Philosophy

The application uses warm gradient colors with purple and blue as the main theme, creating a dreamy and gentle atmosphere. The interface design is clean and elegant, focusing on the user's emotional experience.

## 💾 Data Storage

Currently, the application uses the browser's LocalStorage for local data storage. All data is saved in the user's browser, ensuring privacy and security.

## 🔮 Future Plans

- [ ] Add more emotional tags and categories
- [ ] Support image uploads
- [ ] Add background music
- [ ] Support exporting memories as images or PDFs
- [ ] Add time capsule feature (timed opening)
- [ ] Support cloud synchronization (optional)

## 📝 License

MIT License

---

> "Deep fingerprints left in the heart of everyone you've loved, warming the heart"