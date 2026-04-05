import React, { useState } from "react";
import { useAuth } from "@/src/lib/AuthContext";
import { Button } from "@/src/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, CreditCard, Building } from "lucide-react";

export default function Payments() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);

  if (!user || user.role === 'normal') {
    navigate("/profile");
    return null;
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      navigate("/profile");
    }, 800);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <button onClick={() => navigate("/profile")} className="flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-950 mb-6 transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Profile
      </button>

      <div className="bg-white rounded-3xl border border-zinc-200 p-8 shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-2">
          <CreditCard className="w-6 h-6" /> Payment Collection Settings
        </h1>
        <p className="text-zinc-500 mb-8">
          Add your bank details or payment gateway account to receive earnings from bookings.
        </p>
        
        <form onSubmit={handleSave} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">Bank Name</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950 bg-white">
                <option value="">Select Bank</option>
                <option value="gtb">Guaranty Trust Bank</option>
                <option value="zenith">Zenith Bank</option>
                <option value="access">Access Bank</option>
                <option value="uba">United Bank for Africa</option>
                <option value="first">First Bank of Nigeria</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">Account Number</label>
              <input
                type="text"
                placeholder="0000000000"
                maxLength={10}
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">Account Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950"
              />
            </div>
          </div>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px bg-zinc-200 flex-1"></div>
            <span className="text-sm text-zinc-400 font-medium uppercase tracking-wider">OR</span>
            <div className="h-px bg-zinc-200 flex-1"></div>
          </div>

          <div className="p-6 rounded-2xl border border-zinc-200 bg-zinc-50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-medium">Connect Payment Gateway</h4>
                <p className="text-sm text-zinc-500">Paystack, Flutterwave, etc.</p>
              </div>
            </div>
            <Button variant="outline" type="button" className="rounded-xl">Connect</Button>
          </div>

          <div className="pt-6 border-t border-zinc-100 flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => navigate("/profile")}>Cancel</Button>
            <Button type="submit" disabled={isSaving} className="rounded-xl min-w-[120px]">
              {isSaving ? "Saving..." : "Save Details"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
