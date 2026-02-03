import React from 'react';

const ScoutingCard = ({ title, content, type = "default" }) => {
    const getColors = () => {
        switch (type) {
            case "danger": return "border-rose-500/20 bg-rose-500/5 text-rose-400";
            case "warning": return "border-amber-500/20 bg-amber-500/5 text-amber-500";
            case "success": return "border-emerald-500/20 bg-emerald-500/5 text-emerald-500";
            default: return "border-primary/20 bg-primary/5 text-primary";
        }
    };

    return (
        <div className={`p-5 rounded-xl border glass-card ${getColors()}`}>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-3 opacity-80">{title}</h3>
            <div className="text-slate-200">
                {Array.isArray(content) ? (
                    <ul className="space-y-2">
                        {content.map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-current mt-2 opacity-50" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="leading-relaxed">{content}</p>
                )}
            </div>
        </div>
    );
};

export default ScoutingCard;
