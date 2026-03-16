import { useState, useMemo } from 'react';
import { FadeIn } from '../components/FadeIn';
import { SermonCard } from '../components/SermonCard';

// 1. Define an Interface so the code knows exactly what a Sermon looks like
interface Sermon {
  title: string;
  speaker: string;
  date: string;
  category: string;
  series: string;
  videoUrl: string;
  image: string;
}

const ALL_SERMONS: Sermon[] = [
  { title: "Walking in Faith", speaker: "Pastor John Doe", date: "Jan 11, 2026", category: "Faith", series: "Foundations", videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", image: "https://images.unsplash.com/photo-1507692049790-de58290a4334?q=80&w=800" },
  { title: "The Power of Prayer", speaker: "Sarah Jenkins", date: "Jan 4, 2026", category: "Spiritual Growth", series: "Foundations", videoUrl: "#", image: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=800" },
  { title: "Finding Peace in Chaos", speaker: "Pastor John Doe", date: "Dec 28, 2025", category: "Mental Health", series: "Modern Living", videoUrl: "#", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800" },
  { title: "Community & Connection", speaker: "Mark Stevens", date: "Dec 21, 2025", category: "Community", series: "Modern Living", videoUrl: "#", image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800" },
  { title: "Grace Abounding", speaker: "Sarah Jenkins", date: "Dec 14, 2025", category: "Theology", series: "Deep Dives", videoUrl: "#", image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=800" },
  { title: "The Heart of Worship", speaker: "David Chen", date: "Dec 7, 2025", category: "Worship", series: "Deep Dives", videoUrl: "#", image: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?q=80&w=800" },
];

export default function Sermons() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");

  const categories = useMemo(() => {
    const cats = ALL_SERMONS.map(s => s.category);
    return ["All", ...new Set(cats)];
  }, []);

  const filteredSermons = useMemo(() => {
    return ALL_SERMONS.filter(sermon => {
      const matchesSearch = sermon.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           sermon.speaker.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === "All" || sermon.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  // FIX FOR LINE 38/39: Explicitly type the accumulator as Record<string, Sermon[]>
  const sermonsBySeries = useMemo(() => {
    return filteredSermons.reduce<Record<string, Sermon[]>>((acc, sermon) => {
      const seriesName = sermon.series || "Other";
      if (!acc[seriesName]) acc[seriesName] = [];
      acc[seriesName].push(sermon);
      return acc;
    }, {});
  }, [filteredSermons]);

  const featuredSermon = ALL_SERMONS[0];

  return (
    <div className="bg-stone-50 min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {featuredSermon && (
          <section className="pt-16 mb-20">
            <FadeIn>
              <div className="relative group overflow-hidden rounded-xl bg-white shadow-xl flex flex-col lg:flex-row items-stretch">
                <div className="lg:w-3/5 overflow-hidden">
                  <img 
                    src={featuredSermon.image} 
                    alt={featuredSermon.title} 
                    className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-700 min-h-[300px]" 
                  />
                </div>
                <div className="p-8 lg:p-12 lg:w-2/5 flex flex-col justify-center">
                  <span className="text-emerald-600 font-bold tracking-widest text-xs uppercase mb-2">Latest Message</span>
                  <h2 className="text-3xl font-serif font-bold text-stone-900 mb-4">{featuredSermon.title}</h2>
                  <p className="text-stone-600 mb-6 line-clamp-2">Join us for our latest teaching: {featuredSermon.title} with {featuredSermon.speaker}.</p>
                  <button className="px-6 py-3 bg-stone-900 text-white font-semibold rounded hover:bg-emerald-700 transition-colors self-start">
                    Watch Now
                  </button>
                </div>
              </div>
            </FadeIn>
          </section>
        )}

        {/* Toolbar */}
        <div className="flex flex-col space-y-6 mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center space-x-6 border-b border-stone-200">
              <button 
                onClick={() => setViewMode("grid")}
                className={`pb-2 text-sm font-bold tracking-widest transition-all ${viewMode === 'grid' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-stone-400'}`}
              >
                LATEST
              </button>
              <button 
                onClick={() => setViewMode("series")}
                className={`pb-2 text-sm font-bold tracking-widest transition-all ${viewMode === 'series' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-stone-400'}`}
              >
                BY SERIES
              </button>
            </div>
            <input 
              type="text" 
              placeholder="Search library..." 
              className="px-4 py-2 border-b border-stone-300 bg-transparent focus:outline-none focus:border-emerald-600 w-full md:w-64 transition-colors"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 rounded text-[10px] font-black uppercase tracking-tighter transition-colors ${activeCategory === cat ? 'bg-emerald-600 text-white' : 'bg-stone-200 text-stone-600 hover:bg-stone-300'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Content Render */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSermons.map((sermon) => (
              <FadeIn key={sermon.title}>
                <SermonCard {...sermon} />
              </FadeIn>
            ))}
          </div>
        ) : (
          <div className="space-y-20">
            {/* FIX FOR LINE 133: The .map will now correctly identify 'messages' as Sermon[] */}
            {Object.entries(sermonsBySeries).map(([seriesName, messages]) => (
              <div key={seriesName}>
                <div className="flex items-center gap-4 mb-8">
                  <h3 className="text-2xl font-serif font-bold text-stone-800 uppercase tracking-tight">{seriesName}</h3>
                  <div className="flex-1 h-px bg-stone-200"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {messages.map((sermon) => (
                    <SermonCard key={`${seriesName}-${sermon.title}`} {...sermon} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}