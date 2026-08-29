import React, { useState, useEffect } from 'react';
import { Search, Filter, BookOpen, Clock, Laptop, Layers, Award, ArrowRight, AlertCircle, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';
import { Internship, PageRoute } from '../types';
import { fetchInternships, isSupabaseConfigured } from '../lib/supabase';

interface InternshipsListProps {
  onNavigate: (route: PageRoute, slug?: string) => void;
}

export const InternshipsList: React.FC<InternshipsListProps> = ({ onNavigate }) => {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('All');

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      setLoading(true);
      const res = await fetchInternships();
      if (isMounted) {
        setInternships(res.data);
        setError(res.error);
        setLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Extract unique domains
  const domains = ['All', ...Array.from(new Set(internships.map((i) => i.domain)))];

  // Filter internships
  const filteredInternships = internships.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesDomain = selectedDomain === 'All' || item.domain === selectedDomain;

    return matchesSearch && matchesDomain;
  });

  return (
    <div className="min-h-screen bg-slate-50/60 py-12 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
            <span>EXPERIENTIAL COHORTS</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Explore Active Internships
          </h1>
          <p className="text-slate-600 text-sm sm:text-base font-medium">
            Build practical projects, gain industry-aligned mentorship, and earn verifiable credentials.
          </p>
        </div>

        {/* Search and Filters Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-3 sm:gap-4 items-stretch md:items-center justify-between">
          {/* Search Input */}
          <div className="relative w-full md:w-80 lg:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, domain, or skill..."
              className="w-full pl-11 pr-4 py-3 rounded-xl sm:rounded-2xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600 p-1"
              >
                Clear
              </button>
            )}
          </div>

          {/* Domain Category Filter - Smooth Touch Carousel on mobile */}
          <div className="w-full md:w-auto flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
            <Filter className="w-4 h-4 text-emerald-600 shrink-0 hidden sm:block" />
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              {domains.map((dom) => (
                <button
                  key={dom}
                  onClick={() => setSelectedDomain(dom)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer min-h-[36px] ${
                    selectedDomain === dom
                      ? 'bg-[#14472d] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700'
                  }`}
                >
                  {dom}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="py-20 flex flex-col items-center justify-center space-y-4">
            <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
            <p className="text-sm font-medium text-slate-500">Loading verified internships...</p>
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="bg-red-50 border border-red-200 p-4 rounded-2xl flex items-center gap-3 text-red-700 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Internships Grid with 3D lifts */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredInternships.map((internship) => (
              <div
                key={internship.id}
                onClick={() => onNavigate('internship-detail', internship.slug)}
                className="card-3d-lift bg-white rounded-3xl border-2 border-slate-100 hover:border-emerald-400 p-6 shadow-sm hover:shadow-xl cursor-pointer group flex flex-col justify-between transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-[11px] font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {internship.domain}
                    </span>
                    <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      {internship.duration}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 group-hover:text-emerald-700 transition-colors leading-tight">
                    {internship.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {internship.description}
                  </p>

                  <div className="pt-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Key Stack & Technologies:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {internship.skills.slice(0, 4).map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold"
                        >
                          {skill}
                        </span>
                      ))}
                      {internship.skills.length > 4 && (
                        <span className="px-1.5 py-0.5 text-[10px] text-slate-400 font-bold">
                          +{internship.skills.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Available Tracks</span>
                    <span className="text-xs font-black text-emerald-700">Free / Verified</span>
                  </div>

                  <div className="flex items-center gap-1 text-xs font-black text-emerald-600 group-hover:translate-x-1 transition-transform">
                    <span>View Curriculum</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filteredInternships.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border-2 border-slate-200 p-8">
            <h3 className="text-lg font-bold text-slate-900 mb-1">No internships found</h3>
            <p className="text-xs text-slate-500 mb-4">Try clearing your search query or selecting "All" domains.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedDomain('All'); }}
              className="btn-3d-primary text-white px-5 py-2.5 rounded-xl text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
