import React, { useState, useRef, useEffect } from 'react';
import { Send, Heart, Smile, Gift, Flower2 } from 'lucide-react';
import MessageItem from './MessageItem';

const QuickReplies = ({ onReply }) => {
    const suggestions = [
        '目前的澆水教學',
        '植物葉子變黃了...',
        '推薦室內好養植物',
        '多肉植物照顧秘訣',
        '換盆的時機判斷',
        '施肥的頻率建議',
        '剛收到的植物如何拆箱？',
        '我的植栽何時到貨？',
        '如何申請退換貨？',
        '聯絡真人小管家'
    ];

    return (
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide">
            {suggestions.map((text, i) => (
                <button
                    key={i}
                    onClick={() => onReply(text)}
                    className="whitespace-nowrap px-4 py-2.5 rounded-full border border-sage/20 bg-white/40 hover:border-sage hover:text-leaf hover:bg-sage/10 text-xs text-leaf/60 transition-all duration-300 font-medium"
                >
                    {text}
                </button>
            ))}
        </div>
    );
};

const TypingIndicator = () => (
    <div className="flex gap-1.5 p-4 bg-white/60 backdrop-blur-md border border-sage/10 rounded-[2rem] rounded-tl-none w-20 mb-8 shadow-sm">
        <div className="w-2 h-2 bg-sage/30 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 bg-sage/50 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 bg-sage/80 rounded-full animate-bounce"></div>
    </div>
);

const ChatWindow = () => {
    const [messages, setMessages] = useState([
        { id: 1, text: '歡迎光臨花語小舖！我是您的小花助手 🌸 今天有什麼我可以幫您的嗎？', sender: 'bot', time: '13:00' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef(null);

    const scrollToBottom = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = (text = input) => {
        if (!text.trim()) return;

        const newUserMsg = {
            id: Date.now(),
            text,
            sender: 'user',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, newUserMsg]);
        setInput('');

        // Botanical Knowledge Base
        const knowledgeBase = [
            {
                keywords: ['澆水', '喝水', '乾'],
                reply: '盆土表面兩指節深處乾了再澆水，記得要澆透直到水從底孔流出喔！每次澆水後也要確保底盤沒有積水，才不會爛根。🌿'
            },
            {
                keywords: ['葉子變黃', '黃葉', '枯'],
                reply: '葉子變黃通常有幾個原因：如果是老葉變黃是正常代謝；如果是新葉變黃，可能是水分過多、光照不足或是養分不夠。建議您可以檢查一下根部是否有異味，並調整光照位置。🌻'
            },
            {
                keywords: ['陽光', '光照', '太陽'],
                reply: '大多數室內植物喜歡「明亮的散射光」。避免讓嬌嫩的葉片直接曝曬在正午的強光下，以免曬傷。如果葉片變得很小且間距拉長，那就是光線不足的警訊喔！☀️'
            },
            {
                keywords: ['換盆', '盆子'],
                reply: '換盆最好的時機是春季生長季開始前。選擇比原本大 1-2 吋的盆器即可，換盆時可以稍微剪除枯黃的老根，並補充足夠的新鮮培養土。🪴'
            },
            {
                keywords: ['施肥', '肥料', '營養'],
                reply: '在春夏生長旺盛期，可以每 2-4 週施一次稀釋後的液態肥。入冬後植物進入休眠期，就建議停止施肥，讓植物好好休息。🥣'
            },
            {
                keywords: ['多肉', '照顧', '秘訣'],
                reply: '多肉植物的大忌是水分過多。請堅持「寧乾勿濕」，環境要通風且至少有半天的充足陽光，這樣多肉才會長得圓潤可愛且顏色鮮艷喔！🌵'
            },
            {
                keywords: ['拆箱', '開箱', '收'],
                reply: '剛收到的植物因為經過物流運輸比較虛弱。拆箱後請先放在通風陰涼處，不要立刻澆大水或曬太陽，讓它適應環境 2-3 天後再開始正式養護。📦'
            },
            {
                keywords: ['到貨', '配送', '物流'],
                reply: '一般訂單會在 3-5 個工作天內送達。您可以提供訂單編號，我為您向小園丁查詢目前的配送狀態喔！🚛'
            },
            {
                keywords: ['退換貨', '退貨', '換貨'],
                reply: '如植物在收抵時有嚴重毀損，請於 48 小時內拍下照片聯絡我們。我們會第一時間為您辦理退換貨流程，不用擔心！🤝'
            },
            {
                keywords: ['真人', '客服', '管家'],
                reply: '沒問題，我這就為您轉接我們的專業小管家！請稍候片刻，小管家正在前往線上的路上...🏃‍♂️'
            }
        ];

        // Simulate Bot Response
        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);

            let replyText = `收到您的訊息：「${text}」🌿 我們的小園丁正在為您處理中！通常會在 15 分鐘內給您更詳細的建議。`;

            // Check Knowledge Base
            for (const item of knowledgeBase) {
                if (item.keywords.some(k => text.includes(k))) {
                    replyText = item.reply;
                    break;
                }
            }

            const botResponse = {
                id: Date.now() + 1,
                text: replyText,
                sender: 'bot',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, botResponse]);
        }, 1500);
    };

    const onKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden bg-cream/40">
            {/* Messages Area */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-8 py-8 scroll-smooth"
            >
                <div className="max-w-4xl mx-auto">
                    {messages.map((m) => (
                        <MessageItem key={m.id} message={m} />
                    ))}
                    {isTyping && <TypingIndicator />}
                </div>
            </div>

            {/* Input Area */}
            <div className="p-8 border-t border-sage/10 bg-white/40">
                <div className="max-w-4xl mx-auto">
                    <QuickReplies onReply={handleSend} />

                    <div className="flex items-end gap-3 p-2 bg-white rounded-[2rem] border border-sage/20 shadow-[0_15px_30px_-10px_rgba(154,191,128,0.15)] focus-within:border-sage/50 transition-all">
                        <button className="p-3 text-sage/40 hover:text-sage transition-colors">
                            <Gift size={22} />
                        </button>

                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={onKeyDown}
                            placeholder="我想詢問植物的問題..."
                            rows={1}
                            className="flex-1 bg-transparent border-none focus:ring-0 text-leaf placeholder:text-leaf/20 py-3 resize-none font-sans text-sm min-h-[48px] max-h-32"
                        />

                        <button className="p-3 text-sage/40 hover:text-sage transition-colors">
                            <Smile size={22} />
                        </button>

                        <button
                            onClick={() => handleSend()}
                            disabled={!input.trim()}
                            className={`p-3.5 rounded-full transition-all duration-300 ${input.trim() ? 'bg-sage text-white shadow-soft scale-100 hover:bg-leaf' : 'bg-sage/5 text-sage/20'}`}
                        >
                            <Send size={20} />
                        </button>
                    </div>

                    <p className="text-center text-[10px] text-sage/40 mt-3 font-medium tracking-wide">
                        溫馨提示：您可以按下 Enter 快速送出您的問題 🌿
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ChatWindow;
