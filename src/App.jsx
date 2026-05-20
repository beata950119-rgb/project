import React from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import ChatWindow from './components/ChatWindow';
import { Flower2, Leaf, Sun, Sparkles, Bug, Cloud } from 'lucide-react';

function App() {
  return (
    <div className="flex h-screen w-full bg-cream text-leaf overflow-hidden selection:bg-sage/20 selection:text-leaf relative">
      {/* Soft botanical background gradients */}
      <div className="fixed top-[-20%] right-[-10%] w-[50%] h-[50%] bg-sage/5 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-20%] left-[-10%] w-[50%] h-[50%] bg-blush/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="fixed top-[20%] left-[10%] w-[30%] h-[30%] bg-mint/10 blur-[150px] rounded-full pointer-events-none"></div>

      {/* Cute Floating Decorative Icons - More Obvious & Colorful */}
      <div className="fixed top-16 left-72 text-sage/60 animate-float pointer-events-none drop-shadow-sm">
        <Flower2 size={56} className="fill-sage/20" />
      </div>
      <div className="fixed bottom-32 right-16 text-terracotta/40 animate-float [animation-delay:1s] pointer-events-none">
        <Sparkles size={72} />
      </div>
      <div className="fixed top-40 right-32 text-sage/50 animate-float [animation-delay:0.5s] pointer-events-none transform rotate-12 drop-shadow-sm">
        <Leaf size={44} className="fill-sage/10" />
      </div>
      <div className="fixed bottom-16 left-80 text-blush animate-bounce pointer-events-none drop-shadow-md">
        <Bug size={32} className="fill-blush/20" />
      </div>
      <div className="fixed top-12 right-80 text-terracotta/60 animate-float pointer-events-none drop-shadow-sm">
        <Sun size={48} className="fill-terracotta/10" />
      </div>
      <div className="fixed bottom-40 left-[420px] text-sage/30 animate-float [animation-delay:2s] pointer-events-none -rotate-12">
        <Cloud size={64} className="fill-white/60" />
      </div>

      {/* Extra Tiny Details */}
      <div className="fixed top-1/2 left-[280px] text-blush/60 animate-pulse pointer-events-none">
        <Flower2 size={24} />
      </div>
      <div className="fixed bottom-1/4 right-8 text-sage/40 animate-float pointer-events-none">
        <Leaf size={28} />
      </div>

      <Sidebar />

      <div className="flex-1 flex flex-col h-full relative">
        <Navbar />
        <main className="flex-1 overflow-hidden">
          <ChatWindow />
        </main>
      </div>
    </div>
  );
}

export default App;
