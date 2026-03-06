'use client';

import { useState, useEffect } from 'react';
import { getConfig, getDecision, Decision } from '@/lib/api';
import { useCopyAssistant, AssistantResponse } from '@/lib/copy-assistant';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Users, Sparkles, Terminal, Settings, ChevronRight, Activity, ShieldCheck } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const PRESET_VISITORS = [
    { id: 'v1', name: 'Mobile Visitor (NA)', deviceType: 'mobile', country: 'US', marketingConsent: true },
    { id: 'v2', name: 'Search Engine (Organic)', referrerDomain: 'google.com', marketingConsent: true },
    { id: 'v3', name: 'Private User', deviceType: 'desktop', marketingConsent: false, visitorId: 'sensitive_uuid' },
];

export default function AdminPage() {
    const [config, setConfig] = useState<any>(null);
    const [selectedVisitor, setSelectedVisitor] = useState(PRESET_VISITORS[0]);
    const [decision, setDecision] = useState<Decision | null>(null);
    const [assistantResult, setAssistantResult] = useState<AssistantResponse | null>(null);
    const [isTyping, setIsTyping] = useState(false);
    const { generateCopy, loading: assistantLoading, allowedClaims } = useCopyAssistant();

    useEffect(() => {
        async function loadConfig() {
            try {
                const c = await getConfig('site-default');
                setConfig(c);
            } catch (err) {
                console.error(err);
            }
        }
        loadConfig();
    }, []);

    useEffect(() => {
        async function fetchDecision() {
            if (!selectedVisitor) return;
            try {
                const d = await getDecision({ ...selectedVisitor, siteId: 'site-default' } as any);
                setDecision(d);
            } catch (err) {
                console.error(err);
            }
        }
        fetchDecision();
    }, [selectedVisitor]);

    const handleGenerate = async () => {
        setIsTyping(true);
        setAssistantResult(null);
        try {
            const res = await generateCopy('Create a headline for the decisioning engine.');
            setAssistantResult(res);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#050505] text-white flex">



            {/* Main Content */}
            <main className="flex-1 p-10 max-w-7xl mx-auto w-full space-y-10">
                <header className="flex justify-between items-end">
                    <div className="space-y-1">
                        <h1 className="text-3xl font-bold tracking-tight">Experimentation Hub</h1>
                        <p className="text-neutral-500 text-sm">Orchestrate your edge-personalization rules and AI assets.</p>
                    </div>

                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Rules & Assistant */}
                    <div className="lg:col-span-8 space-y-8">
                        {/* Active Ruleset */}
                        <section className="glass-card rounded-[2.5rem] p-8 space-y-6 overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-8 opacity-5 font-black text-6xl tracking-tighter select-none">RULES</div>
                            <div className="flex justify-between items-center">
                                <h2 className="text-lg font-bold flex items-center gap-2">
                                    <Terminal className="w-4 h-4 text-indigo-400" />
                                    Active Config
                                </h2>
                                <span className="text-xs font-mono text-neutral-500 underline underline-offset-4 cursor-pointer">{config?.configVersion}</span>
                            </div>

                            <div className="space-y-3">
                                {config?.rules.map((rule: any) => (
                                    <motion.div
                                        layout
                                        key={rule.id}
                                        className="group flex flex-col gap-3 p-5 bg-white/2 border border-white/5 rounded-3xl hover:bg-white/[0.04] hover:border-white/10 transition-all cursor-default"
                                    >
                                        <div className="flex justify-between items-center">
                                            <span className="text-[10px] font-bold text-neutral-600 bg-black px-2 py-0.5 rounded-full group-hover:text-indigo-400 transition-colors uppercase tracking-[0.15em]">{rule.id}</span>
                                            <ChevronRight className="w-4 h-4 text-neutral-800 group-hover:text-neutral-400 transition-colors" />
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-sm">
                                                <span className="text-neutral-500 font-medium">IF</span>
                                                <code className="text-indigo-300 font-mono text-xs bg-indigo-500/5 px-2 py-0.5 rounded">
                                                    {JSON.stringify(rule.conditions).replace(/[{}]/g, '').replace(/"/g, '')}
                                                </code>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm">
                                                <span className="text-neutral-500 font-medium">THEN SHOW</span>
                                                <span className="font-bold text-neutral-200">{rule.result.variantId}</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </section>

                        {/* AI Assistant */}
                        <section className="glass-card rounded-[2.5rem] p-8 space-y-6">
                            <div className="flex justify-between items-center">
                                <h2 className="text-lg font-bold flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 text-amber-400" />
                                    Copy Assistant
                                </h2>
                                <motion.button
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleGenerate}
                                    disabled={assistantLoading}
                                    className="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-400 disabled:bg-neutral-800 text-sm font-bold rounded-2xl transition-all shadow-[0_0_20px_rgba(99,102,241,0.2)]"
                                >
                                    {assistantLoading ? 'Optimizing...' : 'Generate New Copy'}
                                </motion.button>
                            </div>

                            <div className="bg-black/40 border border-white/5 rounded-3xl p-8 min-h-[200px] flex flex-col justify-center relative">
                                <AnimatePresence mode="wait">
                                    {isTyping ? (
                                        <motion.div
                                            key="typing"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="space-y-4"
                                        >
                                            <div className="h-6 w-3/4 bg-white/5 rounded-full animate-pulse" />
                                            <div className="h-6 w-1/2 bg-white/5 rounded-full animate-pulse" />
                                        </motion.div>
                                    ) : assistantResult ? (
                                        <motion.div
                                            key="result"
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="space-y-8"
                                        >
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                <div className="space-y-2">
                                                    <span className="text-[10px] font-bold text-neutral-600 uppercase tracking-widest">Primary Headline</span>
                                                    <p className="text-xl font-medium leading-relaxed">{assistantResult.headline1}</p>
                                                </div>
                                                <div className="space-y-2">
                                                    <span className="text-[10px] font-bold text-neutral-600 uppercase tracking-widest">Secondary</span>
                                                    <p className="text-xl font-medium leading-relaxed">{assistantResult.headline2}</p>
                                                </div>
                                            </div>

                                            <div className="pt-6 border-t border-white/5 space-y-3">
                                                <span className="text-[10px] font-bold text-neutral-600 uppercase tracking-widest block">Validation Claims</span>
                                                <div className="flex flex-wrap gap-2">
                                                    {assistantResult.usedClaimIds.length > 0 ? assistantResult.usedClaimIds.map(id => {
                                                        const claim = allowedClaims.find(c => c.id === id);
                                                        return (
                                                            <div key={id} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/5 border border-indigo-500/20 text-indigo-400 text-xs font-medium">
                                                                <ShieldCheck className="w-3 h-3" />
                                                                {claim?.text || id}
                                                            </div>
                                                        );
                                                    }) : (
                                                        <div className="text-xs text-neutral-600 italic">No specific claims referenced.</div>
                                                    )}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ) : (
                                        <div className="text-neutral-700 text-center font-medium italic">Ready to accelerate your marketing copy.</div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </section>
                    </div>

                    {/* Persona Preview Sidebar */}
                    <div className="lg:col-span-4 space-y-8">
                        <section className="glass-card rounded-[2.5rem] p-8 sticky top-10 space-y-8">
                            <h2 className="text-lg font-bold">Simulator</h2>

                            <div className="space-y-4">
                                <label className="block text-[10px] font-bold text-neutral-600 uppercase tracking-widest">Visitor Persona</label>
                                <div className="flex flex-col gap-2">
                                    {PRESET_VISITORS.map(v => (
                                        <button
                                            key={v.id}
                                            onClick={() => setSelectedVisitor(v)}
                                            className={cn(
                                                "text-left px-4 py-3 rounded-2xl transition-all border",
                                                selectedVisitor.id === v.id ? "bg-indigo-500/10 border-indigo-500/30 text-white" : "bg-black border-white/5 text-neutral-500 hover:border-white/10"
                                            )}
                                        >
                                            <span className="text-sm font-bold block">{v.name}</span>
                                            <span className="text-[10px] font-mono opacity-50 uppercase tracking-tighter">{v.deviceType || 'generic'} • {v.country || 'Global'}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="p-6 bg-indigo-500/5 rounded-[2rem] border border-indigo-500/10 space-y-4">
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center text-xs">
                                        <span className="text-neutral-500 font-medium">Marketing Consent</span>
                                        <span className={selectedVisitor.marketingConsent ? 'text-green-400 font-bold' : 'text-amber-400 font-bold'}>
                                            {selectedVisitor.marketingConsent ? 'Accepted' : 'Restricted'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center text-xs">
                                        <span className="text-neutral-500 font-medium">Referrer Domain</span>
                                        <span className="text-neutral-300 font-mono truncate max-w-[120px]">{selectedVisitor.referrerDomain || 'direct'}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-xs">
                                        <span className="text-neutral-500 font-medium">Internal ID</span>
                                        <span className="text-neutral-600 font-mono text-[10px]">
                                            {selectedVisitor.marketingConsent ? (selectedVisitor as any).visitorId : 'NULL (Privacy Mode)'}
                                        </span>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-white/5 space-y-4 text-center">
                                    <span className="text-[10px] font-bold text-neutral-600 uppercase tracking-widest">Live Result</span>
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={decision?.variantId}
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="space-y-1"
                                        >
                                            <p className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-tr from-white to-neutral-500">{decision?.headline}</p>
                                            <p className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-[0.2em]">{decision?.variantId}</p>
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
}
