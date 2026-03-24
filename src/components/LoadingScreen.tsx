import React from 'react'

interface LoadingScreenProps {
    message?: string
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({
    message = "Loading DeFi Risk Monitor..."
}) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
            <div className="text-center">
                {/* Logo/Brand */}
                <div className="mb-8">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
                        <span className="text-white font-bold text-2xl">AI</span>
                    </div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                        DeFi Risk Monitor
                    </h1>
                    <p className="text-gray-400">Autonomous DeFi Analysis</p>
                </div>

                {/* Loading Animation */}
                <div className="mb-6">
                    <div className="flex justify-center space-x-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
                        <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-3 h-3 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                </div>

                {/* Loading Message */}
                <div className="text-gray-300 text-lg">
                    {message}
                </div>

                {/* Progress Indicator */}
                <div className="mt-6">
                    <div className="w-64 bg-gray-700 rounded-full h-2 mx-auto">
                        <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full animate-pulse"></div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-8 text-xs text-gray-500">
                    Powered by Algorand & AI
                </div>
            </div>
        </div>
    )
}

export default LoadingScreen