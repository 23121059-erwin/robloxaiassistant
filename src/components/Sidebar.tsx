import React from 'react';
import { MessageSquare, Info, Settings, Box } from 'lucide-react';

interface SidebarProps {
    onOpenSettings: () => void;
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenSettings, activeTab, setActiveTab }) => {
    return (
        <div className="w-20 lg:w-64 h-full bg-gray-900/50 backdrop-blur-xl border-r border-white/5 flex flex-col p-4">
            <div className="flex items-center gap-3 mb-8 px-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-900/30">
                    <Box className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-xl font-bold text-white hidden lg:block tracking-tight">RobloxAI</h1>
            </div>

            <nav className="flex-1 space-y-2">
                <button
                    onClick={() => setActiveTab('chat')}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${activeTab === 'chat' ? 'bg-blue-600/20 text-blue-400' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
                >
                    <MessageSquare className="w-6 h-6" />
                    <span className="hidden lg:block font-medium">Chat</span>
                </button>

                <button
                    onClick={() => setActiveTab('about')}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${activeTab === 'about' ? 'bg-blue-600/20 text-blue-400' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
                >
                    <Info className="w-6 h-6" />
                    <span className="hidden lg:block font-medium">About</span>
                </button>
            </nav>

            <button
                onClick={onOpenSettings}
                className="mt-auto w-full flex items-center gap-3 px-3 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all"
            >
                <Settings className="w-6 h-6" />
                <span className="hidden lg:block font-medium">Settings</span>
            </button>
        </div>
    );
};
