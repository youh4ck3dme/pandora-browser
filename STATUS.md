# PΛND0RΛ Browser - Status projektu

## Aktuálny stav

Projekt je v **aktívnom vývoji**. Základná funkcionalita je implementovaná.

---

## Čo je hotové

### UI Základy

- [x] Next.js 15.2.8 s App Router a TypeScript
- [x] Tailwind CSS v4 konfigurácia
- [x] shadcn/ui komponenty (button, input, dialog, dropdown-menu, tabs, atď.)
- [x] Dark/Light mode toggle
- [x] Particle animácia na pozadí (`components/gl/`)

### Fonts & Assets

- [x] Geist font
- [x] Sentient font (custom)
- [x] Favicon a ikony

### Welcome Page

- [x] `components/welcome-page.tsx` - Fullscreen 100vh úvodná stránka
  - Particle animácia na pozadí
  - PΛND0RΛ logo s glow efektom
  - "Browse Without Limits" headline s gradient animáciou
  - CTA tlačidlá pre Setup Biometrics a Quick Login
  - Feature pills (Biometric Auth, Zero Knowledge, Privacy First)
  - Floating elements a smooth animácie

### Autentifikácia (WebAuthn)

- [x] `app/auth/register/page.tsx` - Registrácia s WebAuthn
  - Username krok
  - Biometric setup s platform authenticator
  - Success state s redirect na browser
  - Error handling pre rôzne WebAuthn scenáre
- [x] `app/auth/login/page.tsx` - Prihlásenie s WebAuthn
  - Zobrazenie uloženého používateľa
  - Biometric autentifikácia
  - Passkey podpora

### Browser UI

- [x] `app/browser/page.tsx` - Kompletné browser rozhranie
  - Tab bar s multi-tab podporou
  - Omnibox (URL bar) s search/URL detekciou
  - Navigation controls (späť, dopredu, refresh, home)
  - Sidebar s Bookmarks, History, Downloads panelmi
  - Dark/Light mode toggle
  - New Tab Page s particle animáciou a časom
  - Quick links (Google, GitHub, YouTube, Reddit)

---

## Čo treba ešte implementovať

### Browser Core (Priorita: VYSOKÁ)

- [x] Drag-and-drop pre zmenu poradia tabov
- [x] Context menu na taboch (pin, mute, duplicate, close)
- [x] Autocomplete v omniboxe z histórie a záložiek
- [x] Favicon načítavanie pre externé stránky
- [x] Lazy loading neaktívnych tabov

### Data Persistence (Priorita: VYSOKÁ)

- [x] `lib/storage.ts` - localStorage wrapper pre históriu, záložky, nastavenia
- [x] `lib/browser-context.tsx` - React Context pre globálny state
- [x] Ukladanie histórie prehliadania (max 1000 položiek)
- [x] Import/Export záložiek (JSON)

### Keyboard Shortcuts (Priorita: STREDNÁ)

| Skratka        | Akcia                     | Status |
| -------------- | ------------------------- | ------ |
| `Ctrl+T`       | Nová záložka              | ✅     |
| `Ctrl+W`       | Zatvoriť záložku          | ✅     |
| `Ctrl+Shift+T` | Otvoriť zatvorenú záložku | ✅     |
| `Ctrl+Tab`     | Ďalšia záložka            | ✅     |
| `Ctrl+L`       | Focus omnibox             | ✅     |
| `Ctrl+B`       | Toggle sidebar            | ✅     |
| `F5`           | Refresh                   | ✅     |

### Electron Integrácia (Priorita: NÍZKA)

- [x] `electron/main.mts` - Hlavný Electron proces (implemented as mts)
- [x] `electron/preload.ts` - contextBridge API
- [x] Splash window s animáciou
- [x] Auto-updater

---

## User Flow

```mermaid
Welcome Page (/)
    ↓
Register (/auth/register) ← → Login (/auth/login)
    ↓                              ↓
    └──────── Browser (/browser) ──┘
```

---

## Technické poznámky

### Obmedzenia v v0 prostredí

- **iframe security**: Niektoré stránky blokujú embedding (X-Frame-Options)
- **WebAuthn**: Vyžaduje HTTPS alebo localhost
- **Electron**: Plná Electron funkcionalita vyžaduje lokálny vývoj

---

### Posledná aktualizácia: Január 2026

### Posledná aktualizácia: Január 2026

- [x] AI Intelligence (Page Scan): Prepojenie Copilota s aktuálnym tabom.
- [x] Forge Studio 2.0: Knižnica hotových UI komponentov.
- [x] Advanced Shield: Živý výpis blokovaných trékerov.
- [x] Wallet History: Implementácia histórie transakcií.

### Posledná aktualizácia: Február 2026

- [x] **Big Project Cleanup**: Odstránenie redundantných súborov a junk dát.
- [x] **Kategorická Reorganizácia lib/**: Presun logiky do modulov.
- [x] **Standardizácia Importov**: Barrel Exports a nové cesty.
- [x] **Stabilizácia Testov**: Vitest environment fix (58/58 OK).
- [x] **Metadáta & Brandy**: Zjednotenie názvu **PΛND0RΛ** naprieč celým projektom.
