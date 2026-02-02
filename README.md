# PΛND0RΛ Browser

**PΛND0RΛ Browser** is a modern, privacy-focused web browser built for the next generation of the web. It leverages Next.js for a high-performance PWA interface and Electron for deep desktop integration.

## 🚀 Key Features

- **Cyberpunk Aesthetics**: Premium, dark-themed interface built with Tailwind CSS v4 and Framer Motion.
- **Privacy Core**: Integrated **Shield** technology that blocks ads, trackers, and malicious scripts.
- **AI Copilot**: Built-in AI assistant for web content analysis and image generation.
- **Universal Search**: Unified Omnibox with local history, bookmarks, and secure suggestions.
- **Isolation Spaces**: Organize your browsing into 'Default', 'Work', and 'Dev' context spaces.
- **Forge Studio**: Integrated developer suite for PWA component inspection and editing.

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS v4, Lucide React
- **State Management**: Zustand (with IndexedDB persistence)
- **Desktop Runtime**: Electron 39
- **Storage**: IndexedDB (idb-keyval)
- **Testing**: Vitest

## 📦 Installation & Development

### Prerequisites

- Node.js (LTS)
- **pnpm** (`brew install pnpm`)

### Getting Started

1.  **Clone the repository**:

    ```bash
    git clone https://github.com/yourusername/pwa-browser-editor.git
    cd pwa-browser-editor
    ```

2.  **Install dependencies**:

    ```bash
    pnpm install
    ```

3.  **Run Development Mode**:

    ```bash
    # Starts Next.js and Electron concurrently
    pnpm run electron:dev
    ```

4.  **Build for Production**:
    ```bash
    # Generates static export and bundles the electron app
    pnpm run electron:build
    ```

## 🏗️ Project Structure

- `/app` - Next.js App Router (UI Layer)
- `/components` - Modular React components
- `/electron` - Main process and security bridge
- `/lib` - Core logic organized into categorical modules (`api`, `store`, `services`, etc.)
- `/public` - PWA assets, icons, and fonts

## 🧪 Testing

Run high-coverage unit tests with Vitest:

```bash
pnpm test
```

## 📝 License

WTFPL - Do What The Fuck You Want To Public License
