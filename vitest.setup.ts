import { vi } from 'vitest';

// Mock LocalStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: vi.fn((key: string) => store[key] || null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value.toString();
    }),
    removeItem: vi.fn((key: string) => {
      delete store[key];
    }),
    clear: vi.fn(() => {
      store = {};
    }),
    length: 0,
    key: vi.fn((index: number) => Object.keys(store)[index] || null),
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
  writable: true
});

// Mock matchMedia (often missing in JSDOM)
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // Deprecated
    removeListener: vi.fn(), // Deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Global Aliases for common mocks
vi.mock('@/lib/api', () => ({
  electron: {
    send: vi.fn(),
    invoke: vi.fn(),
    on: vi.fn()
  },
  isElectron: () => true
}));

vi.mock('@/lib/config', () => ({
  config: {
    browser: {
      maxTabs: 10,
      defaultSearchEngine: 'https://google.com/search?q=',
      maxHistoryItems: 1000,
      maxBookmarks: 1000,
      defaultHomePage: 'pandora://newtab'
    },
    storage: {
      keys: {
        tabs: 'pandora_tabs',
        closedTabs: 'pandora_closed_tabs',
        bookmarks: 'pandora_bookmarks',
        history: 'pandora_history',
        settings: 'pandora_settings',
        downloads: 'pandora_downloads'
      }
    }
  }
}));
