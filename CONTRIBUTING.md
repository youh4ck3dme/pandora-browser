# Development Guidelines

## Project Structure

This project follows a feature-based architecture:

- `components/features/{featureName}`: Feature-specific logic (e.g., `browser`, `forge`).
- `components/ui`: Shared Radix-based UI components (shadcn/ui).
- `lib/`: Organized into categorical modules:
  - `api/`: Electron IPC and external API interfaces.
  - `store/`: Zustand stores for global state.
  - `storage/`: Persistence layer (LocalStorage & IndexedDB).
  - `services/`: Business logic and external service integrations.
  - `utils/`: Shared helper functions and global utilities.
  - `hooks/`: Reusable React hooks.
  - `config/`: Global application settings and constants.

## Getting Started

1. **Install dependencies**:

   ```bash
   pnpm install
   ```

2. **Run development server**:

   ```bash
   pnpm dev
   ```

   The server will start on [http://localhost:5353](http://localhost:5353).

3. **Electron Development**:

   ```bash
   pnpm electron:dev
   ```

## State Management

We use **Zustand** for state management. Stores are located in `lib/store`.

## Styling

We use **Tailwind CSS v4**.

## Committing

Please follow conventional commits (feat, fix, chore, etc.).
