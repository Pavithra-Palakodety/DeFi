/**
 * Service for communicating with the DeFi monitoring backend
 */

export interface WalletAnalysisData {
    price_drop: number
    large_transaction: boolean
    liquidity: number
}

export interface AnalysisResult {
    risk_score: number
    alerts: string[]
}

const BACKEND_URL = 'http://localhost:5000'

/**
 * Analyze wallet data for DeFi risks
 */
export async function analyzeWallet(data: WalletAnalysisData): Promise<AnalysisResult> {
    try {
        const response = await fetch(`${BACKEND_URL}/analyze`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        })

        if (!response.ok) {
            throw new Error(`Backend error: ${response.statusText}`)
        }

        const result: AnalysisResult = await response.json()
        return result
    } catch (error) {
        console.error('Error analyzing wallet:', error)
        throw error
    }
}

/**
 * Get backend health status
 */
export async function getBackendStatus(): Promise<boolean> {
    try {
        const response = await fetch(`${BACKEND_URL}/`, {
            method: 'GET',
        })
        return response.ok
    } catch {
        return false
    }
}
