import { useState } from "react";
import { useAuth } from "@/src/lib/AuthContext";
import { Button } from "@/src/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, PlusCircle, Users, Trash2, Camera } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";

export default function ManageTeam() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user || user.role !== 'organization') {
    navigate("/profile");
    return null;
  }

  const [team, setTeam] = useState([
    { id: 1, name: "Sarah Jenkins", role: "Senior Stylist", email: "sarah@example.com", phone: "+2348000000000", avatar: "https://picsum.photos/seed/staff1/100/100" },
    { id: 2, name: "Marcus Chen", role: "Massage Therapist", email: "marcus@example.com", phone: "+2348000000001", avatar: "https://picsum.photos/seed/staff2/100/100" },
  ]);

  const [isAdding, setIsAdding] = useState(false);

  const deleteMember = (id: number) => {
    setTeam(team.filter(m => m.id !== id));
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <button onClick={() => navigate("/profile")} className="flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-950 mb-6 transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Profile
      </button>

      <div className="bg-white rounded-3xl border border-zinc-200 p-8 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6" /> Team Management
          </h1>
          <Button className="rounded-full gap-1" onClick={() => setIsAdding(true)}>
            <PlusCircle className="w-4 h-4" /> Add Member
          </Button>
        </div>

        {isAdding && (
          <div className="mb-8 p-6 rounded-2xl border border-zinc-200 bg-zinc-50 animate-in fade-in slide-in-from-top-4">
            <h3 className="font-semibold text-lg mb-4">Add Team Member</h3>
            <div className="space-y-4">
              <div className="flex flex-col items-center mb-6">
                <div className="relative group cursor-pointer">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-sm bg-zinc-200 flex items-center justify-center">
                    <Camera className="w-6 h-6 text-zinc-400" />
                  </div>
                  <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-xs text-zinc-500 mt-2">Upload Photo</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Full Name</label>
                  <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Role</label>
                  <input type="text" placeholder="e.g. Stylist, Photographer" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Phone (Optional)</label>
                  <input type="tel" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Email (Optional)</label>
                  <input type="email" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Availability</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950 bg-white">
                  <option>Follows Business Hours</option>
                  <option>Custom Schedule</option>
                </select>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
                <Button className="rounded-xl">Save Member</Button>
              </div>
            </div>
          </div>
        )}
        
        <div className="space-y-4">
          {team.map((member) => (
            <div key={member.id} className="p-6 rounded-2xl border border-zinc-200 bg-zinc-50 flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:border-zinc-300 transition-colors">
              <div className="flex items-center gap-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={member.avatar} />
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-semibold text-lg">{member.name}</h4>
                  <p className="text-sm text-zinc-500">{member.role}</p>
                  <div className="flex gap-3 mt-1 text-xs text-zinc-400">
                    {member.phone && <span>{member.phone}</span>}
                    {member.email && <span>{member.email}</span>}
                  </div>
                </div>
              </div>
              <div className="flex sm:flex-col gap-2">
                <Button variant="outline" size="sm" className="rounded-xl flex-1 sm:flex-none">Edit Member</Button>
                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl flex-1 sm:flex-none" onClick={() => deleteMember(member.id)}>
                  <Trash2 className="w-4 h-4 mr-1" /> Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
