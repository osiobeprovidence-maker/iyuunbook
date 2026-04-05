import { useAuth } from "@/src/lib/AuthContext";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, BarChart3, TrendingUp, Eye, CalendarCheck, DollarSign } from "lucide-react";

export default function Analytics() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user || user.role === 'normal') {
    navigate("/profile");
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <button onClick={() => navigate("/profile")} className="flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-950 mb-6 transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Profile
      </button>

      <div className="bg-white rounded-3xl border border-zinc-200 p-8 shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight mb-8 flex items-center gap-2">
          <BarChart3 className="w-6 h-6" /> Analytics Overview
        </h1>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="p-6 rounded-2xl border border-zinc-100 bg-zinc-50">
            <div className="flex items-center gap-2 text-zinc-500 mb-2">
              <Eye className="w-4 h-4" />
              <span className="text-sm font-medium">Total Views</span>
            </div>
            <div className="text-3xl font-semibold">1,248</div>
            <div className="text-xs text-emerald-600 flex items-center gap-1 mt-2">
              <TrendingUp className="w-3 h-3" /> +12% this month
            </div>
          </div>
          <div className="p-6 rounded-2xl border border-zinc-100 bg-zinc-50">
            <div className="flex items-center gap-2 text-zinc-500 mb-2">
              <CalendarCheck className="w-4 h-4" />
              <span className="text-sm font-medium">Total Bookings</span>
            </div>
            <div className="text-3xl font-semibold">84</div>
            <div className="text-xs text-emerald-600 flex items-center gap-1 mt-2">
              <TrendingUp className="w-3 h-3" /> +5% this month
            </div>
          </div>
          <div className="p-6 rounded-2xl border border-zinc-100 bg-zinc-50">
            <div className="flex items-center gap-2 text-zinc-500 mb-2">
              <DollarSign className="w-4 h-4" />
              <span className="text-sm font-medium">Revenue (MTD)</span>
            </div>
            <div className="text-3xl font-semibold">$3,450</div>
            <div className="text-xs text-emerald-600 flex items-center gap-1 mt-2">
              <TrendingUp className="w-3 h-3" /> +18% this month
            </div>
          </div>
          <div className="p-6 rounded-2xl border border-zinc-100 bg-zinc-50">
            <div className="flex items-center gap-2 text-zinc-500 mb-2">
              <BarChart3 className="w-4 h-4" />
              <span className="text-sm font-medium">Conversion</span>
            </div>
            <div className="text-3xl font-semibold">6.7%</div>
            <div className="text-xs text-zinc-500 flex items-center gap-1 mt-2">
              Views to bookings
            </div>
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-6">Top Performing Services</h2>
        <div className="space-y-4 mb-12">
          <div className="p-4 rounded-2xl border border-zinc-100 bg-zinc-50 flex justify-between items-center">
            <div>
              <h4 className="font-medium">Standard Consultation</h4>
              <p className="text-sm text-zinc-500">42 bookings • $4,200 revenue</p>
            </div>
            <div className="text-right">
              <div className="font-semibold text-emerald-600">50% of total</div>
            </div>
          </div>
          <div className="p-4 rounded-2xl border border-zinc-100 bg-zinc-50 flex justify-between items-center">
            <div>
              <h4 className="font-medium">Premium Package</h4>
              <p className="text-sm text-zinc-500">28 bookings • $7,000 revenue</p>
            </div>
            <div className="text-right">
              <div className="font-semibold text-emerald-600">33% of total</div>
            </div>
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-6">Portfolio Performance</h2>
        <div className="space-y-4">
          <div className="p-4 rounded-2xl border border-zinc-100 bg-zinc-50 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-zinc-200 overflow-hidden">
                <img src="https://picsum.photos/seed/work1/100/100" alt="Work" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-medium">Bridal Makeup Look</h4>
                <p className="text-sm text-zinc-500">Posted Oct 12, 2026</p>
              </div>
            </div>
            <div className="text-right flex gap-6">
              <div>
                <div className="text-sm text-zinc-500">Views</div>
                <div className="font-semibold">342</div>
              </div>
              <div>
                <div className="text-sm text-zinc-500">Bookings</div>
                <div className="font-semibold">12</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
