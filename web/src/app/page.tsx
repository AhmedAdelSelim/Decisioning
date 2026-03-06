'use client';

import { useEffect, useState } from 'react';
import { getDecision, Decision } from '@/lib/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, Globe, Sparkles } from 'lucide-react';

export default function Home() {
  const [consent, setConsent] = useState(false);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDecision() {
      setLoading(true);
      try {
        const visitor = {
          visitorId: 'user-premium',
          deviceType: window.innerWidth < 768 ? 'mobile' : 'desktop' as any,
          referrerDomain: document.referrer ? new URL(document.referrer).hostname : 'direct',
          marketingConsent: consent,
          siteId: 'site-default',
        };
        const d = await getDecision(visitor);
        setDecision(d);
      } catch (err) {
        console.error(err);
      } finally {
        setTimeout(() => setLoading(false), 800);
      }
    }
    fetchDecision();
  }, [consent]);

  return (
    <main className="relative min-h-screen bg-[#050505] text-white overflow-hidden selection:bg-indigo-500/30">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full animate-mesh" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/10 blur-[120px] rounded-full animate-mesh [animation-delay:2s]" />
      </div>

      <nav className="relative z-10 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 font-bold text-xl tracking-tighter"
        >

          Selim Decisioning
        </motion.div>


      </nav>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 md:py-48 flex flex-col items-center text-center">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <div className="w-12 h-12 border-2 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mx-auto" />
              <p className="text-neutral-500 animate-pulse text-sm font-mono">CALCULATING VARIANT...</p>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-12"
            >
              <div className="space-y-6">


                <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9]">
                  {decision?.headline.split(' ').map((word, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="inline-block mr-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-500"
                    >
                      {word}
                    </motion.span>
                  ))}
                </h1>
              </div>

              <div className="flex flex-col items-center gap-4">
                <div className="glass-card px-6 py-3 rounded-2xl flex items-center gap-6 text-sm font-mono">
                  <div className="flex flex-col items-start leading-none gap-1">
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest">Variant</span>
                    <span className="text-indigo-400">{decision?.variantId}</span>
                  </div>
                  <div className="w-px h-8 bg-white/10" />
                  <div className="flex flex-col items-start leading-none gap-1">
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest">Config</span>
                    <span className="text-cyan-400">{decision?.configVersion}</span>
                  </div>
                </div>


              </div>
            </motion.div>
          )}
        </AnimatePresence>


      </div>
    </main>
  );
}
