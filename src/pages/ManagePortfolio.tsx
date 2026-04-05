import { useState } from "react";
import { useAuth } from "@/src/lib/AuthContext";
import { Button } from "@/src/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, PlusCircle, Trash2 } from "lucide-react";
import { MOCK_WORKS } from "@/src/data/mock";

export default function ManagePortfolio() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user || user.role === 'normal') {
    navigate("/profile");
    return null;
  }

  const [portfolio, setPortfolio] = useState(MOCK_WORKS.slice(0, 6));

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <button onClick={() => navigate("/profile")} className="flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-950 mb-6 transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Profile
      </button>

      <div className="bg-white rounded-3xl border border-zinc-200 p-8 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-semibold tracking-tight">Portfolio</h1>
          <Button className="rounded-full gap-1">
            <PlusCircle className="w-4 h-4" /> Upload Work
          </Button>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          <div className="aspect-[3/4] rounded-2xl border-2 border-dashed border-zinc-200 flex flex-col items-center justify-center text-zinc-400 hover:text-zinc-600 hover:border-zinc-400 hover:bg-zinc-50 transition-colors cursor-pointer">
            <PlusCircle className="w-8 h-8 mb-2" />
            <span className="text-sm font-medium">Add Photo/Video</span>
          </div>
          
          {portfolio.map((work) => (
            <div key={work.id} className="relative aspect-[3/4] rounded-2xl overflow-hidden group">
              <img src={work.imageUrl} alt={work.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                <Button variant="secondary" size="sm" className="rounded-full">Edit Details</Button>
                <Button variant="destructive" size="sm" className="rounded-full bg-red-600 hover:bg-red-700 text-white">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
