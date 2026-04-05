import React, { useState } from "react";
import { useAuth } from "@/src/lib/AuthContext";
import { Button } from "@/src/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, User, Building2, Clock, Star, Camera } from "lucide-react";

export default function EditProfile() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"personal" | "public" | "hours" | "reviews">("personal");
  const [isSaving, setIsSaving] = useState(false);

  if (!user) {
    navigate("/profile");
    return null;
  }

  const isPro = user.role === 'professional' || user.role === 'organization';

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      // Mock save
    }, 800);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <button onClick={() => navigate("/profile")} className="flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-950 mb-6 transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Profile
      </button>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-1/4 space-y-2">
          <button 
            onClick={() => setActiveTab("personal")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === "personal" ? "bg-zinc-950 text-white" : "text-zinc-600 hover:bg-zinc-100"}`}
          >
            <User className="w-4 h-4" /> Personal Info
          </button>
          
          {isPro && (
            <>
              <button 
                onClick={() => setActiveTab("public")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === "public" ? "bg-zinc-950 text-white" : "text-zinc-600 hover:bg-zinc-100"}`}
              >
                <Building2 className="w-4 h-4" /> Public Profile
              </button>
              <button 
                onClick={() => setActiveTab("hours")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === "hours" ? "bg-zinc-950 text-white" : "text-zinc-600 hover:bg-zinc-100"}`}
              >
                <Clock className="w-4 h-4" /> Business Hours
              </button>
              <button 
                onClick={() => setActiveTab("reviews")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === "reviews" ? "bg-zinc-950 text-white" : "text-zinc-600 hover:bg-zinc-100"}`}
              >
                <Star className="w-4 h-4" /> Reviews
              </button>
            </>
          )}
        </div>

        {/* Content Area */}
        <div className="w-full md:w-3/4">
          <div className="bg-white rounded-3xl border border-zinc-200 p-8 shadow-sm">
            
            {activeTab === "personal" && (
              <form onSubmit={handleSave} className="space-y-6">
                <h2 className="text-xl font-semibold mb-6">Personal Information</h2>
                <div className="flex flex-col items-center mb-8">
                  <div className="relative group cursor-pointer">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md">
                      <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Camera className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <p className="text-xs text-zinc-500 mt-2">Click to change photo</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Full Name</label>
                  <input type="text" defaultValue={user.name} className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Email Address</label>
                  <input type="email" defaultValue={user.email} className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Password</label>
                  <div className="flex gap-2">
                    <input type="password" value="••••••••" disabled className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-500 cursor-not-allowed" />
                    <Button type="button" variant="outline" className="rounded-xl">Change</Button>
                  </div>
                </div>
                <div className="pt-6 border-t border-zinc-100 flex justify-end">
                  <Button type="submit" disabled={isSaving} className="rounded-xl min-w-[120px]">
                    {isSaving ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </form>
            )}

            {activeTab === "public" && isPro && (
              <form onSubmit={handleSave} className="space-y-6">
                <h2 className="text-xl font-semibold mb-6">Public Profile</h2>
                
                {user.role === 'organization' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-zinc-700 mb-1">Organization Name</label>
                      <input type="text" defaultValue={user.name} className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-1">Phone Number</label>
                        <input type="tel" placeholder="+234..." className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-1">Business Email</label>
                        <input type="email" defaultValue={user.email} className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-zinc-700 mb-1">Business Type</label>
                      <select className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950 bg-white">
                        <option>Storefront (Physical Location)</option>
                        <option>Remote (Mobile Service)</option>
                      </select>
                    </div>
                  </>
                )}

                {user.role === 'professional' && (
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">Display Name</label>
                    <input type="text" defaultValue={user.name} className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Category</label>
                  <select className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950 bg-white">
                    <option>Hair Styling</option>
                    <option>Massage Therapy</option>
                    <option>Photography</option>
                    <option>Makeup Artistry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Location / Address</label>
                  <input type="text" defaultValue="Lagos, Nigeria" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Bio / Description</label>
                  <textarea rows={4} defaultValue="Professional service provider with 5 years of experience." className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" />
                </div>
                <div className="pt-6 border-t border-zinc-100 flex justify-end">
                  <Button type="submit" disabled={isSaving} className="rounded-xl min-w-[120px]">
                    {isSaving ? "Saving..." : "Save Profile"}
                  </Button>
                </div>
              </form>
            )}

            {activeTab === "hours" && isPro && (
              <form onSubmit={handleSave} className="space-y-6">
                <h2 className="text-xl font-semibold mb-6">Business Hours</h2>
                <div className="space-y-4">
                  {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day, i) => (
                    <div key={day} className="flex items-center justify-between p-4 rounded-2xl border border-zinc-100 bg-zinc-50">
                      <div className="flex items-center gap-3 w-1/3">
                        <input type="checkbox" defaultChecked={day !== "Sunday"} className="w-4 h-4 rounded border-zinc-300 text-zinc-950 focus:ring-zinc-950" />
                        <span className="font-medium">{day}</span>
                      </div>
                      <div className="flex items-center gap-2 flex-1 justify-end">
                        <input type="time" defaultValue="09:00" className="px-3 py-1.5 rounded-lg border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-950" />
                        <span className="text-zinc-400">to</span>
                        <input type="time" defaultValue="17:00" className="px-3 py-1.5 rounded-lg border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-950" />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pt-6 border-t border-zinc-100 flex justify-end">
                  <Button type="submit" disabled={isSaving} className="rounded-xl min-w-[120px]">
                    {isSaving ? "Saving..." : "Save Hours"}
                  </Button>
                </div>
              </form>
            )}

            {activeTab === "reviews" && isPro && (
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Reviews Settings</h2>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-zinc-700">Public Reviews</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-zinc-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-zinc-950"></div>
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-zinc-200 overflow-hidden">
                          <img src="https://picsum.photos/seed/jess/100/100" alt="Reviewer" />
                        </div>
                        <div>
                          <h4 className="font-medium">Jessica T.</h4>
                          <p className="text-xs text-zinc-500">Oct 12, 2026</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-zinc-600 text-sm">Amazing service! Highly recommended.</p>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
