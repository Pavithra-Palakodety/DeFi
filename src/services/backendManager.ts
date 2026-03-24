/**
 * Backend Configuration and Health Check Utilities
 */

export interface BackendConfig {
    url: string
    timeout: number
    retries: number
}

export class BackendManager {
    private config: BackendConfig
    private isHealthy: boolean = false
    private lastHealthCheckTime: number = 0

    constructor(config: Partial<BackendConfig> = {}) {
        this.config = {
            url: import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000',
            timeout: 5000,
            retries: 3,
            ...config,
        }
    }

    /**
     * Check if backend is healthy
     */
    async checkHealth(): Promise<boolean> {
        const now = Date.now()
        // Cache health check for 5 seconds
        if (now - this.lastHealthCheckTime < 5000) {
            return this.isHealthy
        }

        try {
            const controller = new AbortController()
            const timeoutId = setTimeout(() => controller.abort(), this.config.timeout)

            const response = await fetch(`${this.config.url}/`, {
                method: 'GET',
                signal: controller.signal,
            })

            clearTimeout(timeoutId)
            this.isHealthy = response.ok
            this.lastHealthCheckTime = now
            return this.isHealthy
        } catch (error) {
            console.error('Backend health check failed:', error)
            this.isHealthy = false
            this.lastHealthCheckTime = now
            return false
        }
    }

    /**
     * Get backend URL
     */
    getUrl(): string {
        return this.config.url
    }

    /**
     * Check if backend is currently healthy
     */
    isOnline(): boolean {
        return this.isHealthy
    }

    /**
     * Retry a request with exponential backoff
     */
    async retryRequest<T>(
        requestFn: () => Promise<T>,
        attempt: number = 1
    ): Promise<T> {
        try {
            return await requestFn()
        } catch (error) {
            if (attempt < this.config.retries) {
                const delay = Math.pow(2, attempt - 1) * 1000
                await new Promise((resolve) => setTimeout(resolve, delay))
                return this.retryRequest(requestFn, attempt + 1)
            }
            throw error
        }
    }
}

// Singleton instance
let backendManager: BackendManager | null = null

export function getBackendManager(): BackendManager {
    if (!backendManager) {
        backendManager = new BackendManager()
    }
    return backendManager
}

export function resetBackendManager(): void {
    backendManager = null
}
