import React from 'react';
import { motion } from 'framer-motion';

export const AboutPage: React.FC = () => {
    return (
        <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-gray-900/20 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl bg-gray-900/60 border border-white/10 rounded-3xl p-10 shadow-2xl backdrop-blur-xl"
            >
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                    Roblox AI Assistant
                </h1>
                <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto mb-8" />

                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                    This application was developed as a Final Academic Project for the
                    <span className="text-blue-400 font-semibold"> Information Technology System</span> program.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left bg-black/20 rounded-xl p-6 mb-8">
                    <div>
                        <h3 className="text-sm uppercase tracking-wider text-gray-500 font-bold mb-1">Purpose</h3>
                        <p className="text-gray-200">Assist users with Roblox item knowledge using generative AI.</p>
                    </div>
                    <div>
                        <h3 className="text-sm uppercase tracking-wider text-gray-500 font-bold mb-1">Tech Stack</h3>
                        <p className="text-gray-200">Electron, React, TypeScript, OpenAI API</p>
                    </div>
                </div>

                <p className="text-sm text-gray-500">
                    © 2025 Erwin. All rights reserved.
                </p>
            </motion.div>
        </div>
    );
};
