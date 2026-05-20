import React from 'react';
import { Search, Globe, Bell, Leaf, Bug } from 'lucide-react';

const Navbar = () => {
    return (
        <div className="h-16 border-b border-sage/10 bg-white/60 backdrop-blur-sm flex items-center justify-between px-6 z-10">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 px-3 py-1 bg-mint rounded-full border border-sage/10">
                    <Leaf size={12} className="text-sage fill-sage/20" />
                    <span className="text-[10px] font-bold tracking-widest text-sage uppercase">
                        Garden Online / 門店營業中
                    </span>
                </div>

                <div className="relative group hidden md:block">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-sage/40 group-focus-within:text-sage transition-colors" size={16} />
                    <input
                        type="text"
                        placeholder="搜尋諮詢紀錄..."
                        className="bg-cream/50 border border-sage/10 rounded-full py-1.5 pl-11 pr-12 text-sm focus:outline-none focus:border-sage/40 focus:bg-white transition-all w-72 placeholder:text-leaf/30"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-terracotta/40 animate-bounce">
                        <Bug size={14} />
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-white transition-colors text-leaf/60 hover:text-leaf border border-transparent hover:border-sage/10 font-medium">
                    <Globe size={16} />
                    <span className="text-xs">繁體中文</span>
                </button>

                <div className="w-[1px] h-4 bg-sage/10 mx-1"></div>

                <button className="relative p-2 text-leaf/60 hover:text-leaf transition-colors bg-white/40 rounded-full border border-sage/5">
                    <Bell size={18} />
                    <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-terracotta rounded-full"></div>
                </button>
            </div>
        </div>
    );
};

export default Navbar;
