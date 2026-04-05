import { useState } from "react";
import { useAuth } from "@/src/lib/AuthContext";
import { Button } from "@/src/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";

export default function Subscription() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isCanceling, setIsCanceling] = useState(false);

  if (!user || user.role === 'normal') {
    navigate("/profile");
    return null;
  }

  const isOrg = user.role === 'organization';
  const planName = isOrg ? "Organization Plan" : "Student Entrepreneur Plan";
  const planPrice = isOrg ? "₦10,000" : "₦3,500";
  const renewalDate = "April 2, 2026";

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <button onClick={() => navigate("/profile")} className="flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-950 mb-6 transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Profile
      </button>

      <div className="bg-white rounded-3xl border border-zinc-200 p-8 shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6" /> Subscription Management
        </h1>
        
        <div className="bg-zinc-950 text-white rounded-2xl p-6 relative overflow-hidden mb-8">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-16 -mt-16"></div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div>
              <h3 className="font-semibold text-lg">{planName}</h3>
              <p className="text-zinc-400 text-sm">{planPrice} / month</p>
            </div>
            <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30">Active</Badge>
          </div>
          <p className="text-sm text-zinc-300 relative z-10">
            Your subscription will automatically renew on <strong>{renewalDate}</strong>.
          </p>
        </div>

        <h2 className="text-lg font-semibold mb-4">Plan Features</h2>
        <ul className="space-y-3 mb-8 text-sm text-zinc-600">
          <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Appear in public Lookbook</li>
          <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Accept online bookings</li>
          <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> List unlimited services</li>
          <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Upload portfolio photos & videos</li>
          <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Manage availability calendar</li>
          <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Access professional analytics</li>
          {isOrg && (
            <>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Add and manage team members</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Multiple schedules management</li>
            </>
          )}
        </ul>

        <div className="pt-6 border-t border-zinc-100 flex justify-between items-center">
          <Button variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl" onClick={() => setIsCanceling(true)}>
            Cancel Subscription
          </Button>
          <Button className="rounded-xl">Update Payment Method</Button>
        </div>

        {isCanceling && (
          <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-2xl animate-in fade-in">
            <h4 className="font-medium text-red-800 mb-2">Are you sure you want to cancel?</h4>
            <p className="text-sm text-red-600 mb-4">You will lose access to all professional features at the end of your billing cycle ({renewalDate}). Your profile will be hidden from the Lookbook.</p>
            <div className="flex gap-3">
              <Button variant="destructive" className="rounded-xl">Confirm Cancellation</Button>
              <Button variant="ghost" onClick={() => setIsCanceling(false)} className="rounded-xl">Keep My Plan</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
