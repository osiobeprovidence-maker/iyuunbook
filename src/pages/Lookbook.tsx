import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { MOCK_PROVIDERS, MOCK_WORKS } from "@/src/data/mock";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";

// Distance calculation
function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 3958.8; // Radius of the earth in miles
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)); 
  return R * c; // Distance in miles
}

// Mock user coordinates (e.g., New York)
const USER_COORDS = { lat: 40.7128, lng: -74.0060 };

export default function Lookbook() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [radius, setRadius] = useState<number | null>(null); // miles
  const [showFilters, setShowFilters] = useState(false);

  // Extract all unique skills
  const allSkills = useMemo(() => {
    const skills = new Set<string>();
    MOCK_PROVIDERS.forEach(p => p.skills.forEach(s => skills.add(s)));
    return Array.from(skills).sort();
  }, []);

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const filteredWorks = useMemo(() => {
    return MOCK_WORKS.filter(work => {
      const provider = MOCK_PROVIDERS.find(p => p.id === work.providerId);
      if (!provider) return false;

      // 1. Search Query (matches work title, provider name, category, skills)
      const query = searchQuery.toLowerCase();
      const matchesSearch = !query || 
        work.title.toLowerCase().includes(query) ||
        provider.name.toLowerCase().includes(query) ||
        provider.category.toLowerCase().includes(query) ||
        provider.skills.some(s => s.toLowerCase().includes(query));

      // 2. Skills Filter
      const matchesSkills = selectedSkills.length === 0 || 
        selectedSkills.every(skill => provider.skills.includes(skill));

      // 3. Radius Filter
      let matchesRadius = true;
      if (radius !== null) {
        const dist = getDistance(USER_COORDS.lat, USER_COORDS.lng, provider.coordinates.lat, provider.coordinates.lng);
        matchesRadius = dist <= radius;
      }

      return matchesSearch && matchesSkills && matchesRadius;
    });
  }, [searchQuery, selectedSkills, radius]);

  return (
    <div className="container mx-auto px-4 py-12 md:py-24 max-w-7xl">
      <div className="flex flex-col items-center text-center mb-12 space-y-4">
        <Badge variant="secondary" className="mb-4">
          Discovery-first booking
        </Badge>
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight max-w-3xl">
          Discover and book trusted service providers.
        </h1>
        <p className="text-lg text-zinc-500 max-w-2xl">
          Browse portfolios, find inspiration, and book the exact service you see instantly.
        </p>
      </div>

      {/* Search and Filter Bar */}
      <div className="max-w-4xl mx-auto mb-12">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Search for inspiration, services, or skills (e.g., 'balayage', 'portrait')..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-full border border-zinc-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:border-transparent transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <Button 
            variant="outline" 
            className={`h-auto py-4 px-6 rounded-full gap-2 ${showFilters ? 'bg-zinc-100' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="w-5 h-5" />
            Filters {(selectedSkills.length > 0 || radius !== null) && (
              <span className="bg-zinc-950 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {selectedSkills.length + (radius !== null ? 1 : 0)}
              </span>
            )}
          </Button>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="mt-4 p-6 bg-white rounded-3xl border border-zinc-200 shadow-sm animate-in fade-in slide-in-from-top-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Radius Filter */}
              <div>
                <h3 className="text-sm font-semibold mb-3">Distance (from New York)</h3>
                <div className="flex flex-wrap gap-2">
                  {[5, 10, 25, 50].map(r => (
                    <button
                      key={r}
                      onClick={() => setRadius(radius === r ? null : r)}
                      className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                        radius === r 
                          ? 'bg-zinc-950 text-white border-zinc-950' 
                          : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400'
                      }`}
                    >
                      Within {r} miles
                    </button>
                  ))}
                </div>
              </div>

              {/* Skills Filter */}
              <div>
                <h3 className="text-sm font-semibold mb-3">Skills & Specialties</h3>
                <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-2">
                  {allSkills.map(skill => (
                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                        selectedSkills.includes(skill)
                          ? 'bg-zinc-100 text-zinc-950 border-zinc-950'
                          : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400'
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            {(selectedSkills.length > 0 || radius !== null) && (
              <div className="mt-6 pt-4 border-t border-zinc-100 flex justify-end">
                <Button 
                  variant="ghost" 
                  onClick={() => {
                    setSelectedSkills([]);
                    setRadius(null);
                  }}
                >
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="mb-6 text-zinc-500 font-medium">
        Showing {filteredWorks.length} result{filteredWorks.length !== 1 ? 's' : ''}
      </div>

      {filteredWorks.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-3xl border border-zinc-200">
          <Search className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No inspiration found</h3>
          <p className="text-zinc-500 max-w-md mx-auto">
            Try adjusting your search or filters to find what you're looking for.
          </p>
          <Button 
            className="mt-6"
            onClick={() => {
              setSearchQuery("");
              setSelectedSkills([]);
              setRadius(null);
            }}
          >
            Clear all filters
          </Button>
        </div>
      ) : (
        <div className="columns-2 sm:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
          {filteredWorks.map((work) => {
            const provider = MOCK_PROVIDERS.find(p => p.id === work.providerId)!;
            return (
              <Link 
                key={work.id} 
                to={`/p/${provider.id}?service=${work.serviceId}`}
                className="group relative block break-inside-avoid rounded-2xl overflow-hidden bg-zinc-100 cursor-zoom-in"
              >
                <img 
                  src={work.imageUrl} 
                  alt={work.title}
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                  <div className="flex justify-end">
                    <Button size="sm" className="bg-white text-zinc-950 hover:bg-zinc-200 rounded-full font-semibold shadow-sm">
                      Book
                    </Button>
                  </div>
                  
                  <div>
                    <h3 className="text-white font-medium text-sm mb-2 line-clamp-2">{work.title}</h3>
                    <div className="flex items-center gap-2">
                      <Avatar className="w-6 h-6 border border-white/20">
                        <AvatarImage src={provider.imageUrl} />
                        <AvatarFallback>{provider.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="text-white/90 text-xs font-medium">{provider.name}</span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

