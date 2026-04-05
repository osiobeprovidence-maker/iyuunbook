import React, { useState } from "react";
import { useAuth } from "@/src/lib/AuthContext";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, Calendar, Clock, MapPin, CheckCircle2, XCircle } from "lucide-react";

// Mock data for bookings
const MOCK_BOOKINGS = [
  {
    id: "b1",
    providerName: "Elena Rodriguez",
    serviceName: "Balayage & Styling",
    date: "Oct 24, 2026",
    time: "10:00 AM",
    duration: 120,
    price: 180,
    status: "upcoming",
    location: "Downtown Salon, NY",
    imageUrl: "https://picsum.photos/seed/elena/100/100"
  },
  {
    id: "b2",
    providerName: "Marcus Chen",
    serviceName: "Deep Tissue Massage",
    date: "Sep 15, 2026",
    time: "02:00 PM",
    duration: 60,
    price: 90,
    status: "completed",
    location: "Wellness Center, SF",
    imageUrl: "https://picsum.photos/seed/marcus/100/100"
  },
  {
    id: "b3",
    providerName: "Sarah Jenkins",
    serviceName: "Portrait Photography",
    date: "Aug 02, 2026",
    time: "04:00 PM",
    duration: 90,
    price: 150,
    status: "cancelled",
    location: "Studio 4B, LA",
    imageUrl: "https://picsum.photos/seed/sarah/100/100"
  }
];

export default function BookingHistory() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"all" | "upcoming" | "past">("all");

  if (!user) {
    navigate("/auth");
    return null;
  }

  const filteredBookings = MOCK_BOOKINGS.filter(b => {
    if (activeTab === "upcoming") return b.status === "upcoming";
    if (activeTab === "past") return b.status === "completed" || b.status === "cancelled";
    return true;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "upcoming":
        return <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20 hover:bg-blue-500/20">Upcoming</Badge>;
      case "completed":
        return <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 hover:bg-emerald-500/20"><CheckCircle2 className="w-3 h-3 mr-1" /> Completed</Badge>;
      case "cancelled":
        return <Badge className="bg-red-500/10 text-red-600 border-red-500/20 hover:bg-red-500/20"><XCircle className="w-3 h-3 mr-1" /> Cancelled</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <button 
        onClick={() => navigate("/profile")}
        className="flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-950 mb-6 transition-colors"
      >
        <ChevronLeft className="w-4 h-4 mr-1" />
        Back to Profile
      </button>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Booking History</h1>
        
        <div className="flex bg-zinc-100 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === "all" ? "bg-white text-zinc-950 shadow-sm" : "text-zinc-500 hover:text-zinc-950"}`}
          >
            All Bookings
          </button>
          <button 
            onClick={() => setActiveTab("upcoming")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === "upcoming" ? "bg-white text-zinc-950 shadow-sm" : "text-zinc-500 hover:text-zinc-950"}`}
          >
            Upcoming
          </button>
          <button 
            onClick={() => setActiveTab("past")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === "past" ? "bg-white text-zinc-950 shadow-sm" : "text-zinc-500 hover:text-zinc-950"}`}
          >
            Past
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredBookings.length > 0 ? (
          filteredBookings.map((booking) => (
            <div key={booking.id} className="bg-white rounded-3xl border border-zinc-200 p-6 shadow-sm flex flex-col md:flex-row gap-6 hover:border-zinc-300 transition-colors">
              <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0">
                <img src={booking.imageUrl} alt={booking.providerName} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="text-lg font-semibold">{booking.serviceName}</h3>
                    <p className="text-zinc-500 text-sm">with {booking.providerName}</p>
                  </div>
                  <div>
                    {getStatusBadge(booking.status)}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 mt-4 text-sm text-zinc-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-zinc-400" />
                    <span>{booking.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-zinc-400" />
                    <span>{booking.time} ({booking.duration} min)</span>
                  </div>
                  <div className="flex items-center gap-2 sm:col-span-2">
                    <MapPin className="w-4 h-4 text-zinc-400" />
                    <span>{booking.location}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between items-end border-t md:border-t-0 md:border-l border-zinc-100 pt-4 md:pt-0 md:pl-6">
                <div className="text-xl font-semibold mb-4 md:mb-0">${booking.price}</div>
                <div className="flex gap-2 w-full md:w-auto">
                  {booking.status === "upcoming" ? (
                    <>
                      <Button variant="outline" size="sm" className="flex-1 md:flex-none rounded-xl">Reschedule</Button>
                      <Button variant="ghost" size="sm" className="flex-1 md:flex-none text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl">Cancel</Button>
                    </>
                  ) : booking.status === "completed" ? (
                    <Button variant="outline" size="sm" className="w-full rounded-xl">Book Again</Button>
                  ) : null}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl border border-zinc-200 shadow-sm">
            <Calendar className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-zinc-900 mb-1">No bookings found</h3>
            <p className="text-zinc-500">You don't have any {activeTab !== "all" ? activeTab : ""} bookings yet.</p>
            <Button className="mt-6 rounded-xl" onClick={() => navigate("/")}>Explore Lookbook</Button>
          </div>
        )}
      </div>
    </div>
  );
}
