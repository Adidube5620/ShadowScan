import React, { useState, useEffect } from 'react';
import {
    Play,
    Filter,
    Video,
    Calendar,
    Users,
    Bookmark,
    Search,
    ChevronRight,
    Tag,
    Clock,
    Flame,
    Zap,
    Plus,
    Upload,
    X,
    Save,
    FileVideo,
    AlertCircle
} from 'lucide-react';
import { getTeams } from '../services/api';

const TacticalVods = () => {
    const [teams, setTeams] = useState([]);
    const [selectedTeam, setSelectedTeam] = useState('all');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [uploading, setUploading] = useState(false);

    // Manage VOD Data with local state
    const [vodList, setVodList] = useState([
        {
            id: 'v1',
            title: "Liquid - A-Site Execute Protocol",
            teamId: "liq-001",
            teamName: "Team Liquid",
            category: "Executes",
            thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop",
            duration: "02:45",
            date: "2026-01-15",
            tags: ["A-Site", "Breach", "Flash-Coordination"],
            featured: true
        }
    ]);

    const [uploadData, setUploadData] = useState({
        title: '',
        teamId: '',
        category: 'Executes',
        tags: '',
        file: null
    });

    useEffect(() => {
        const fetchTeams = async () => {
            try {
                const result = await getTeams();
                setTeams(result.data);
                if (result.data.length > 0 && !uploadData.teamId) {
                    setUploadData(prev => ({ ...prev, teamId: result.data[0].id }));
                }
            } catch (error) {
                console.error("Failed to fetch teams for VOD filters", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTeams();
    }, []);

    const categories = ['all', 'Executes', 'Retakes', 'Post-Plants', 'Default Control'];

    const filteredVods = vodList.filter(vod => {
        const matchesTeam = selectedTeam === 'all' || vod.teamId === selectedTeam;
        const matchesCategory = selectedCategory === 'all' || vod.category === selectedCategory;
        const matchesSearch = vod.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            vod.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesTeam && matchesCategory && matchesSearch;
    });

    const featuredVod = vodList.find(v => v.featured) || (filteredVods.length > 0 ? filteredVods[0] : null);

    const handleUploadSubmit = (e) => {
        e.preventDefault();
        setUploading(true);

        // Simulate upload delay
        setTimeout(() => {
            const team = teams.find(t => t.id === uploadData.teamId);
            const newVod = {
                id: `v-${Date.now()}`,
                title: uploadData.title,
                teamId: uploadData.teamId,
                teamName: team ? team.name : 'Unknown Team',
                category: uploadData.category,
                thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2071&auto=format&fit=crop",
                duration: "00:00",
                date: new Date().toISOString().split('T')[0],
                tags: uploadData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
                featured: false
            };

            setVodList([newVod, ...vodList]);
            setUploading(false);
            setShowUploadModal(false);
            setUploadData({
                title: '',
                teamId: teams[0]?.id || '',
                category: 'Executes',
                tags: '',
                file: null
            });
        }, 1500);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto py-8 px-4">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Video className="w-8 h-8 text-cyan-500" />
                        <h1 className="text-4xl font-black text-white tracking-tight">
                            TACTICAL <span className="text-cyan-500">VODS</span>
                        </h1>
                    </div>
                    <p className="text-slate-400 text-lg">
                        Analyze match video and strategic executes from the global tactical database
                    </p>
                </div>

                <button
                    onClick={() => setShowUploadModal(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-cyan-500 text-black font-black rounded-xl hover:bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all transform hover:-translate-y-1 active:translate-y-0"
                >
                    <Upload size={20} />
                    UPLOAD VOD
                </button>
            </div>

            {/* Featured Hero */}
            {featuredVod && (
                <div className="relative rounded-3xl overflow-hidden mb-12 group cursor-pointer border border-white/5 shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>
                    <img
                        src={featuredVod.thumbnail}
                        alt={featuredVod.title}
                        className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    <div className="absolute inset-0 flex items-center justify-center z-20">
                        <div className="w-20 h-20 rounded-full bg-cyan-500 flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.5)] group-hover:scale-110 transition-transform">
                            <Play className="text-black fill-current ml-1" size={32} />
                        </div>
                    </div>

                    <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="bg-cyan-500 text-black text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded">
                                {featuredVod.featured ? 'FEATURED ANALYSIS' : 'LATEST UPLOAD'}
                            </span>
                            <span className="bg-violet-500/20 text-violet-400 border border-violet-500/30 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded flex items-center gap-1">
                                <Zap size={10} /> {featuredVod.category}
                            </span>
                        </div>
                        <h2 className="text-4xl font-black text-white mb-2 max-w-2xl leading-tight">
                            {featuredVod.title}
                        </h2>
                        <div className="flex items-center gap-6 text-slate-400 text-sm font-bold">
                            <div className="flex items-center gap-2">
                                <Users size={16} /> {featuredVod.teamName}
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock size={16} /> {featuredVod.duration}
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar size={16} /> {featuredVod.date}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Controls */}
            <div className="glass-card p-6 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Search */}
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-cyan-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search tactics or tags..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-all font-medium"
                        />
                    </div>

                    {/* Team Filter */}
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <select
                            value={selectedTeam}
                            onChange={(e) => setSelectedTeam(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white appearance-none focus:outline-none focus:border-cyan-500/50 transition-all cursor-pointer font-bold uppercase text-xs tracking-widest"
                        >
                            <option value="all" className="bg-slate-900">All Teams</option>
                            {teams.map(team => (
                                <option key={team.id} value={team.id} className="bg-slate-900">{team.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* Category Filter */}
                    <div className="relative">
                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white appearance-none focus:outline-none focus:border-cyan-500/50 transition-all cursor-pointer font-bold uppercase text-xs tracking-widest"
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat} className="bg-slate-900">{cat === 'all' ? 'All Tactics' : cat}</option>
                            ))}
                        </select>
                    </div>

                    {/* Refresh Status */}
                    <div className="flex items-center justify-end px-2">
                        <div className="text-right">
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-0.5">Database Status</p>
                            <p className="text-xs font-black text-green-500 flex items-center justify-end gap-1.5 uppercase">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                Synced
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Video Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredVods.map(vod => (
                    <div key={vod.id} className="group glass-card overflow-hidden hover:border-cyan-500/30 transition-all flex flex-col">
                        {/* Thumbnail */}
                        <div className="relative aspect-video overflow-hidden">
                            <img
                                src={vod.thumbnail}
                                alt={vod.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="p-3 rounded-full bg-cyan-500 text-black shadow-lg">
                                    <Play size={20} fill="currentColor" />
                                </div>
                            </div>
                            <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 rounded text-[10px] font-bold text-white">
                                {vod.duration}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-5 flex-1 flex flex-col">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="text-[9px] font-black uppercase text-cyan-500 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/20">
                                    {vod.category}
                                </span>
                                <span className="text-[9px] font-black uppercase text-slate-400">
                                    {vod.date}
                                </span>
                            </div>

                            <h3 className="text-lg font-black text-white hover:text-cyan-400 transition-colors mb-4 line-clamp-2">
                                {vod.title}
                            </h3>

                            <div className="mt-auto space-y-4">
                                {/* Tags */}
                                <div className="flex flex-wrap gap-1.5">
                                    {vod.tags.map(tag => (
                                        <span key={tag} className="text-[10px] font-bold text-slate-500 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                                            #{tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Footer */}
                                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                                        <Users size={14} className="text-cyan-500/50" />
                                        {vod.teamName}
                                    </div>
                                    <button className="p-1.5 hover:bg-white/5 rounded-lg transition-colors text-slate-500 hover:text-cyan-500">
                                        <Bookmark size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredVods.length === 0 && (
                <div className="py-20 text-center">
                    <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Flame className="text-slate-700" size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">No tactical insights found</h3>
                    <p className="text-slate-500">Upload your tactical VODs to start the analysis loop</p>
                </div>
            )}

            {/* Upload VOD Modal */}
            {showUploadModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={() => !uploading && setShowUploadModal(false)}></div>
                    <div className="glass-card w-full max-w-lg relative z-10 animate-in fade-in zoom-in duration-300 overflow-hidden">
                        {/* Modal Header */}
                        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-cyan-500/10 to-transparent">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400 border border-cyan-500/30">
                                    <Upload size={20} />
                                </div>
                                <h2 className="text-xl font-black text-white uppercase tracking-tight">Sync Tactical <span className="text-cyan-500">VOD</span></h2>
                            </div>
                            <button
                                onClick={() => setShowUploadModal(false)}
                                className="p-2 hover:bg-white/5 rounded-full transition-colors text-slate-400 hover:text-white"
                                disabled={uploading}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <form onSubmit={handleUploadSubmit} className="p-8 space-y-6">
                            {/* File Dropzone Placeholder */}
                            <div className="border-2 border-dashed border-white/10 rounded-2xl p-8 text-center hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all group cursor-pointer">
                                <FileVideo className="w-12 h-12 text-slate-600 mx-auto mb-4 group-hover:text-cyan-500" />
                                <p className="text-sm font-bold text-white mb-1">Select Tactical Video File</p>
                                <p className="text-[10px] uppercase font-black text-slate-500 tracking-widest">MP4, MOV up to 500MB</p>
                                <input type="file" className="hidden" accept="video/*" />
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest ml-1">Analysis Title</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="e.g. NAVI A-Site Split Exec"
                                        value={uploadData.title}
                                        onChange={(e) => setUploadData({ ...uploadData, title: e.target.value })}
                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-all font-bold"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest ml-1">Team Entity</label>
                                        <select
                                            value={uploadData.teamId}
                                            onChange={(e) => setUploadData({ ...uploadData, teamId: e.target.value })}
                                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-500/50 transition-all font-bold appearance-none cursor-pointer"
                                        >
                                            {teams.map(team => (
                                                <option key={team.id} value={team.id} className="bg-slate-900">{team.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest ml-1">Tactical Category</label>
                                        <select
                                            value={uploadData.category}
                                            onChange={(e) => setUploadData({ ...uploadData, category: e.target.value })}
                                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-500/50 transition-all font-bold appearance-none cursor-pointer"
                                        >
                                            {categories.slice(1).map(cat => (
                                                <option key={cat} value={cat} className="bg-slate-900">{cat}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest ml-1">Technical Tags (Comma separated)</label>
                                    <input
                                        type="text"
                                        placeholder="Split, Mid-Control, Utility"
                                        value={uploadData.tags}
                                        onChange={(e) => setUploadData({ ...uploadData, tags: e.target.value })}
                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-all font-bold"
                                    />
                                </div>
                            </div>

                            <div className="pt-4 flex flex-col gap-3">
                                <button
                                    type="submit"
                                    disabled={uploading}
                                    className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2"
                                >
                                    {uploading ? (
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                                            SYNCING TO DATABASE...
                                        </div>
                                    ) : (
                                        <>
                                            <Save size={18} />
                                            INITIALIZE SYNC
                                        </>
                                    )}
                                </button>
                                <div className="flex items-center gap-2 justify-center text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                                    <AlertCircle size={12} className="text-cyan-500" />
                                    AI will automatically generate analysis timestamps upon sync
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TacticalVods;
