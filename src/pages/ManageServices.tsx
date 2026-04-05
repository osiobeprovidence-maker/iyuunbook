import { useState } from "react";
import { useAuth } from "@/src/lib/AuthContext";
import { Button } from "@/src/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, PlusCircle, Clock, Archive, CheckCircle2, XCircle, Users } from "lucide-react";

export default function ManageServices() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user || user.role === 'normal') {
    navigate("/profile");
    return null;
  }

  const [services, setServices] = useState([
    { id: 1, name: "Standard Consultation", duration: 60, price: 100, desc: "Basic assessment", active: true, assignedTo: "Sarah Jenkins" },
    { id: 2, name: "Premium Package", duration: 120, price: 250, desc: "Full service", active: true, assignedTo: "All" },
    { id: 3, name: "Quick Touch-up", duration: 30, price: 50, desc: "Fast service", active: false, assignedTo: "Marcus Chen" },
  ]);

  const [isAdding, setIsAdding] = useState(false);

  const toggleActive = (id: number) => {
    setServices(services.map(s => s.id === id ? { ...s, active: !s.active } : s));
  };

  const archiveService = (id: number) => {
    // In a real app, this would mark it as archived in the DB
    setServices(services.filter(s => s.id !== id));
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <button onClick={() => navigate("/profile")} className="flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-950 mb-6 transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Profile
      </button>

      <div className="bg-white rounded-3xl border border-zinc-200 p-8 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-semibold tracking-tight">My Services</h1>
          <Button className="rounded-full gap-1" onClick={() => setIsAdding(true)}>
            <PlusCircle className="w-4 h-4" /> Add Service
          </Button>
        </div>

        {isAdding && (
          <div className="mb-8 p-6 rounded-2xl border border-zinc-200 bg-zinc-50 animate-in fade-in slide-in-from-top-4">
            <h3 className="font-semibold text-lg mb-4">Add New Service</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Service Name</label>
                <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Description</label>
                <textarea rows={2} className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Price ($)</label>
                  <input type="number" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Duration (min)</label>
                  <input type="number" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" />
                </div>
              </div>
              {user.role === 'organization' && (
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Assigned Team Member (Optional)</label>
                  <select className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950 bg-white">
                    <option>All Team Members</option>
                    <option>Sarah Jenkins</option>
                    <option>Marcus Chen</option>
                  </select>
                </div>
              )}
              <div className="flex items-center gap-2 pt-2">
                <input type="checkbox" id="active" defaultChecked className="w-4 h-4 rounded border-zinc-300 text-zinc-950 focus:ring-zinc-950" />
                <label htmlFor="active" className="text-sm font-medium text-zinc-700">Active (Visible to clients)</label>
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
                <Button className="rounded-xl">Save Service</Button>
              </div>
            </div>
          </div>
        )}
        
        <div className="space-y-4">
          {services.map((service) => (
            <div key={service.id} className={`p-6 rounded-2xl border ${service.active ? 'border-zinc-200 bg-white' : 'border-zinc-100 bg-zinc-50 opacity-75'} flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:border-zinc-300 transition-colors`}>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h4 className="font-semibold text-lg">{service.name}</h4>
                  {service.active ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                      <CheckCircle2 className="w-3 h-3" /> Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-zinc-200 text-zinc-700">
                      <XCircle className="w-3 h-3" /> Inactive
                    </span>
                  )}
                </div>
                <p className="text-sm text-zinc-500 mb-3">{service.desc}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-zinc-600">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {service.duration} min
                  </span>
                  <span className="text-zinc-950">${service.price}</span>
                  {user.role === 'organization' && service.assignedTo && (
                    <span className="flex items-center gap-1 text-zinc-500">
                      <Users className="w-4 h-4" />
                      {service.assignedTo}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex sm:flex-col gap-2">
                <Button variant="outline" size="sm" className="rounded-xl flex-1 sm:flex-none" onClick={() => toggleActive(service.id)}>
                  {service.active ? 'Deactivate' : 'Activate'}
                </Button>
                <Button variant="outline" size="sm" className="rounded-xl flex-1 sm:flex-none">Edit</Button>
                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl flex-1 sm:flex-none" onClick={() => archiveService(service.id)}>
                  <Archive className="w-4 h-4 mr-1" /> Archive
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
