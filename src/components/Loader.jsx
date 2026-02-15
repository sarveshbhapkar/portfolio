import { useProgress } from '@react-three/drei'
import { motion } from 'framer-motion'

export default function Loader() {
    const { progress } = useProgress()

    return (
        <div className="fixed top-0 left-0 w-full h-full bg-black flex flex-col justify-center items-center z-50 pointer-events-none">
            <div className="w-64">
                <div className="flex justify-between items-end mb-2 font-mono text-xs text-gray-500">
                    <span>SYSTEM_INITIALIZING...</span>
                    <span>{progress.toFixed(0)}%</span>
                </div>

                <div className="w-full h-1 bg-gray-900 overflow-hidden relative">
                    <motion.div
                        className="h-full bg-void-accent"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.1 }}
                    />
                </div>

                <div className="mt-2 text-center">
                    <span className="animate-pulse text-void-accent font-mono text-xs ">
                        [ LOADING_ASSETS ]
                    </span>
                </div>
            </div>
        </div>
    )
}
