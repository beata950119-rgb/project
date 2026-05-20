import React from 'react';
import { Sprout, Settings, User, Flower2, Heart, Info, Home, Sparkles } from 'lucide-react';

const Sidebar = () => {
    const categories = [
        { id: 'tech', name: '養護諮詢', icon: <Sprout size={18} /> },
        { id: 'billing', name: '訂單查詢', icon: <Flower2 size={18} /> },
        { id: 'general', name: '售後關懷', icon: <Heart size={18} /> },
    ];

    const history = [
        { title: '多肉植物澆水頻率', date: '5 分鐘前' },
        { title: '玫瑰花萎靡處理', date: '1 小時前' },
        { title: '換盆注意事項', date: '昨日' },
    ];

    return (
        <div className="w-64 h-full bg-mint/30 flex flex-col border-r border-sage/10">
            <div className="p-6">
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-full bg-sage flex items-center justify-center text-white shadow-soft animate-float">
                        <Flower2 size={24} />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold font-display tracking-tight text-leaf">
                            花語助手
                        </h1>
                        <p className="text-[10px] text-sage font-medium uppercase tracking-widest">Botanical Care</p>
                    </div>
                </div>

                <div className="space-y-1 mb-8">
                    <p className="text-[10px] uppercase tracking-widest text-leaf/40 font-bold mb-4 ml-2 flex items-center gap-1">
                        服務主題 <Sparkles size={10} className="text-sage" />
                    </p>
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 hover:bg-white/60 group border border-transparent hover:border-sage/10"
                        >
                            <span className="text-sage group-hover:scale-110 transition-transform">
                                {cat.icon}
                            </span>
                            <span className="text-sm font-medium text-leaf group-hover:text-leaf">
                                {cat.name}
                            </span>
                        </button>
                    ))}
                </div>

                <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest text-leaf/40 font-bold mb-4 ml-2 flex items-center gap-1">
                        聊聊紀錄 <Heart size={10} className="text-blush fill-blush" />
                    </p>
                    {history.map((item, i) => (
                        <button
                            key={i}
                            className="w-full flex flex-col items-start gap-1 px-4 py-3 rounded-2xl transition-all duration-300 hover:bg-white/40 border border-transparent hover:border-sage/10"
                        >
                            <span className="text-sm text-leaf/80 line-clamp-1">{item.title}</span>
                            <span className="text-[10px] text-sage/60 font-medium">{item.date}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="mt-auto p-4 border-t border-sage/10">
                <div className="flex items-center gap-3 px-3 py-2 rounded-2xl hover:bg-white/50 transition-colors cursor-pointer group">
                    <div className="w-9 h-9 rounded-full bg-blush/30 flex items-center justify-center group-hover:border-sage/30 border border-transparent">
                        <User size={18} className="text-leaf/60 group-hover:text-leaf" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-medium text-leaf">小花管理員</p>
                        <p className="text-[10px] text-leaf/40">hello@flower.com</p>
                    </div>
                    <Settings size={16} className="text-leaf/40 hover:text-leaf" />
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
