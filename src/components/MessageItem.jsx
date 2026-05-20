import React from 'react';

const MessageItem = ({ message }) => {
    const isBot = message.sender === 'bot';

    return (
        <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-8 group animate-in fade-in slide-in-from-bottom-4 duration-500`}>
            <div className={`max-w-[75%] flex flex-col ${isBot ? 'items-start' : 'items-end'}`}>
                <div className={`flex items-center gap-2 mb-2 px-2`}>
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${isBot ? 'text-sage' : 'text-terracotta/70'}`}>
                        {isBot ? '小花助手' : '愛花主人'}
                    </span>
                    <span className="text-[10px] text-leaf/30 font-medium">{message.time}</span>
                </div>

                <div className={`
          px-5 py-3.5 text-sm leading-relaxed shadow-[0_10px_25px_-5px_rgba(154,191,128,0.1)]
          ${isBot
                        ? 'bot-bubble'
                        : 'user-bubble'
                    }
        `}>
                    {message.text}
                </div>
            </div>
        </div>
    );
};

export default MessageItem;
