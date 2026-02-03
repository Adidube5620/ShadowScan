import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Shield,
    Target,
    Settings,
    LogOut,
    Zap
} from 'lucide-react';

const Sidebar = () => {
    const location = useLocation();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: Users, label: 'Teams', path: '/teams' },
        { icon: Shield, label: 'Defensive Ops', path: '/defensive-ops' },
        { icon: Target, label: 'Tactical Vods', path: '/vods' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    const isActive = (path) => {
        if (path === '/' && (location.pathname === '/' || location.pathname.startsWith('/dashboard'))) return true;
        return location.pathname === path;
    };

    return (
        <div className="w-64 bg-surface border-r border-border flex flex-col h-screen sticky top-0">
            <div className="p-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center border border-primary/30">
                    <Zap className="text-primary w-6 h-6 animate-glow-pulse" />
                </div>
                <span className="font-bold text-xl tracking-tight text-white">ShadowScan</span>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-2">
                {menuItems.map((item, index) => (
                    <Link
                        key={index}
                        to={item.path}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${isActive(item.path)
                            ? 'bg-primary/10 text-primary border border-primary/20 shadow-sm'
                            : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                            }`}
                    >
                        <item.icon className="w-5 h-5" />
                        <span className="font-medium">{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t border-border">
                <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-rose-400 transition-colors">
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
