import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface MessageBubbleProps {
    role: 'user' | 'assistant';
    content: string;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ role, content }) => {
    const isUser = role === 'user';

    return (
        <div className={twMerge("flex w-full mb-4", isUser ? "justify-end" : "justify-start")}>
            <div
                className={twMerge(
                    "max-w-[80%] rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-md backdrop-blur-md",
                    isUser
                        ? "bg-blue-600/80 text-white rounded-br-none"
                        : "bg-gray-800/60 text-gray-100 rounded-bl-none border border-white/10"
                )}
            >
                <div className="whitespace-pre-wrap">{content}</div>
            </div>
        </div>
    );
};
