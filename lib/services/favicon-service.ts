/**
 * Favicon Service
 * Helper to get favicon URLs from domains using various providers (Google, DuckDuckGo, etc.)
 */

export class FaviconService {
    /**
     * Get a high-quality favicon URL for a given domain/URL
     * @param url The full URL or domain
     * @param size Size in pixels (default 32)
     */
    public static getFaviconUrl(url: string, size: number = 32): string {
        try {
            if (!url || url.startsWith('pandora://')) {
                return ''; // No favicon for internal pages
            }

            const domain = new URL(url).hostname;

            // Primary: Google S2 Converter
            // format: https://www.google.com/s2/favicons?domain=${domain}&sz=${size}
            return `https://www.google.com/s2/favicons?domain=${domain}&sz=${size}`;

            // Backup (if needed): DuckDuckGo Icons
            // return `https://icons.duckduckgo.com/ip3/${domain}.ico`;
        } catch (e) {
            return '';
        }
    }

    /**
     * Get a placeholder icon component or path
     */
    public static getPlaceholder(): string {
        return '/icons/globe.svg';
    }
}
