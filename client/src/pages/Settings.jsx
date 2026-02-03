import React, { useState } from 'react';
import {
    Settings as SettingsIcon,
    User,
    Database,
    Monitor,
    Bell,
    Shield,
    Globe,
    Zap,
    Save,
    RefreshCw,
    Terminal,
    Github,
    Cpu
} from 'lucide-react';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('general');
    const [saving, setSaving] = useState(false);

    const tabs = [
        { id: 'general', label: 'General', icon: <Globe size={18} /> },
        { id: 'profile', label: 'Profile', icon: <User size={18} /> },
        { id: 'api', label: 'API & Data', icon: <Database size={18} /> },
        { id: 'interface', label: 'Interface', icon: <Monitor size={18} /> },
        { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> }
    ];

    const handleSave = () => {
        setSaving(true);
        setTimeout(() => setSaving(false), 800);
    };

    return (
        <div className="max-w-7xl mx-auto py-8 px-4">
            {/* Header */}
            <div className="mb-10">
                <div className="flex items-center gap-3 mb-2">
                    <SettingsIcon className="w-8 h-8 text-cyan-500" />
                    <h1 className="text-4xl font-black text-white tracking-tight">
                        SYSTEM <span className="text-cyan-500">SETTINGS</span>
                    </h1>
                </div>
                <p className="text-slate-400 text-lg">
                    Configure your tactical environment and data synchronization preferences
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Sidebar Tabs */}
                <div className="lg:col-span-3 space-y-2">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === tab.id
                                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                                    : 'text-slate-500 hover:text-white hover:bg-white/5 border border-transparent'
                                }`}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}

                    <div className="mt-8 p-4 rounded-xl bg-violet-500/5 border border-violet-500/10">
                        <div className="flex items-center gap-2 mb-2">
                            <Shield className="w-4 h-4 text-violet-400" />
                            <span className="text-[10px] font-black uppercase text-violet-300">Security Status</span>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed">
                            Your tactical data is encrypted with AES-256 standard and synced to private cloud.
                        </p>
                    </div>
                </div>

                {/* Content Area */}
                <div className="lg:col-span-9">
                    <div className="glass-card p-8 relative overflow-hidden">
                        {/* Background Decoration */}
                        <div className="absolute top-0 right-0 p-8 opacity-5">
                            <SettingsIcon size={160} />
                        </div>

                        {activeTab === 'general' && (
                            <div className="space-y-8 relative z-10">
                                <section>
                                    <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2">
                                        <Globe className="text-cyan-500" size={20} /> Regional Calibration
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Default Region</label>
                                            <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition-all font-bold text-sm">
                                                <option className="bg-slate-900">EMEA (Europe/Middle East)</option>
                                                <option className="bg-slate-900">NA (North America)</option>
                                                <option className="bg-slate-900">AP (Asia Pacific)</option>
                                                <option className="bg-slate-900">LATAM (Latin America)</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Database Language</label>
                                            <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition-all font-bold text-sm">
                                                <option className="bg-slate-900">English (Global)</option>
                                                <option className="bg-slate-900">Japanese</option>
                                                <option className="bg-slate-900">Korean</option>
                                                <option className="bg-slate-900">Portuguese-BR</option>
                                            </select>
                                        </div>
                                    </div>
                                </section>

                                <section>
                                    <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2">
                                        <Zap className="text-cyan-500" size={20} /> Performance Mode
                                    </h3>
                                    <div className="space-y-4">
                                        <label className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 cursor-pointer hover:bg-white/10 transition-all group">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                                                    <Cpu size={20} />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-white text-sm">Hardware Acceleration</p>
                                                    <p className="text-xs text-slate-500">Enable GPU-based rendering for 3D trajectory maps</p>
                                                </div>
                                            </div>
                                            <input type="checkbox" defaultChecked className="w-5 h-5 accent-cyan-500" />
                                        </label>
                                        <label className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 cursor-pointer hover:bg-white/10 transition-all group">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400">
                                                    <RefreshCw size={20} />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-white text-sm">Real-time Stream Sync</p>
                                                    <p className="text-xs text-slate-500">Keep VOD analysis data synchronized with live feeds</p>
                                                </div>
                                            </div>
                                            <input type="checkbox" defaultChecked className="w-5 h-5 accent-violet-500" />
                                        </label>
                                    </div>
                                </section>
                            </div>
                        )}

                        {activeTab === 'api' && (
                            <div className="space-y-8 relative z-10">
                                <section>
                                    <h3 className="text-xl font-black text-white mb-2 flex items-center gap-2">
                                        <Database className="text-cyan-500" size={20} /> Core API Services
                                    </h3>
                                    <p className="text-slate-400 text-sm mb-6">Manage your backend data providers and synchronization loops.</p>

                                    <div className="space-y-4">
                                        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                                                    <Database className="text-cyan-400" size={24} />
                                                </div>
                                                <div>
                                                    <p className="font-black text-white">Supabase Cloud Sync</p>
                                                    <div className="flex items-center gap-2">
                                                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                                        <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">Connected & Healthy</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-white hover:bg-white/10 transition-all">Re-sync</button>
                                                <button className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-xs font-bold text-white hover:bg-cyan-500 hover:text-black transition-all">Configure</button>
                                            </div>
                                        </div>

                                        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center border border-violet-500/20">
                                                    <Terminal className="text-violet-400" size={24} />
                                                </div>
                                                <div>
                                                    <p className="font-black text-white">Insight Analysis Engine</p>
                                                    <div className="flex items-center gap-2">
                                                        <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
                                                        <span className="text-[10px] font-bold text-cyan-500 uppercase tracking-widest">Version 2.4.0 (Latest)</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <button className="px-4 py-2 rounded-lg bg-violet-500/10 border border-violet-500/20 text-xs font-bold text-violet-400 hover:bg-violet-500 hover:text-white transition-all">Dev Console</button>
                                        </div>
                                    </div>
                                </section>

                                <section>
                                    <h3 className="text-xl font-black text-white mb-4">Tactical Data Sources</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="p-4 rounded-xl border border-white/5 bg-white/5 flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <Github size={18} className="text-slate-400" />
                                                <span className="text-sm font-bold text-white">Match History Provider</span>
                                            </div>
                                            <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-green-500/20 text-green-500 border border-green-500/20">ACTIVE</span>
                                        </div>
                                        <div className="p-4 rounded-xl border border-white/5 bg-white/5 flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <Globe size={18} className="text-slate-400" />
                                                <span className="text-sm font-bold text-white">Regional API Uplink</span>
                                            </div>
                                            <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-green-500/20 text-green-500 border border-green-500/20">ACTIVE</span>
                                        </div>
                                    </div>
                                </section>
                            </div>
                        )}

                        {/* Placeholder for other tabs */}
                        {(activeTab === 'profile' || activeTab === 'interface' || activeTab === 'notifications') && (
                            <div className="py-20 text-center space-y-4">
                                <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto text-slate-700">
                                    <Zap size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-white uppercase tracking-widest">{activeTab} Configuration</h3>
                                <p className="text-slate-500 text-sm max-w-sm mx-auto">This module is currently operating with system defaults. Customization options will unlock in the next stability update.</p>
                            </div>
                        )}

                        {/* Footer Actions */}
                        <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between">
                            <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                                Last Synced: 2:45 PM
                            </div>
                            <div className="flex gap-4">
                                <button className="px-6 py-2.5 rounded-xl border border-white/10 text-white font-bold text-sm hover:bg-white/5 transition-all">
                                    Factory Reset
                                </button>
                                <button
                                    onClick={handleSave}
                                    className="px-8 py-2.5 rounded-xl bg-cyan-500 text-black font-black text-sm hover:bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all flex items-center gap-2"
                                >
                                    {saving ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} />}
                                    {saving ? 'SAVING...' : 'SAVE CONFIGURATION'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
