import { useState } from "react";
import { useAuth } from "@/src/lib/AuthContext";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";
import { Settings, Calendar, Briefcase, Users, BarChart3, CreditCard, ShieldCheck, User as UserIcon, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, upgradeAccount, logout } = useAuth();
  const [isUpgrading, setIsUpgrading] = useState(false);
  const navigate = useNavigate();

  if (!user) {
    return <div className="p-12 text-center">Please log in to view your profile.</div>;
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isPro = user.role === 'professional' || user.role === 'organization';

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar / Profile Info */}
        <div className="w-full md:w-1/3 space-y-6">
          <div className="bg-white rounded-3xl border border-zinc-200 p-6 shadow-sm text-center">
            <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-white shadow-md">
              <AvatarImage src={user.avatarUrl} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <h1 className="text-2xl font-semibold tracking-tight">{user.name}</h1>
            <p className="text-zinc-500 mb-4">{user.email}</p>
            
            <Badge variant={isPro ? "verified" : "secondary"} className="mb-6">
              {user.role === 'organization' ? 'Organization' : user.role === 'professional' ? 'Student Entrepreneur' : 'Normal User'}
            </Badge>
            
            {isPro && (
              <Button variant="outline" className="w-full rounded-xl mb-2" onClick={() => navigate(`/p/${user.id}`)}>
                View Public Profile
              </Button>
            )}
            <Button variant="ghost" className="w-full rounded-xl text-red-600 hover:text-red-700 hover:bg-red-50" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" /> Log Out
            </Button>
          </div>

          {!isPro && (
            <div className="bg-zinc-950 text-white rounded-3xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-16 -mt-16"></div>
              <h3 className="font-semibold text-lg mb-2 relative z-10">Become a Provider</h3>
              <p className="text-sm text-zinc-400 mb-6 relative z-10">
                Upgrade for <strong>₦3,500/month</strong> to list services, appear in the Lookbook, and receive bookings.
              </p>
              
              {!isUpgrading ? (
                <Button 
                  className="w-full bg-white text-zinc-950 hover:bg-zinc-200 rounded-xl font-medium relative z-10"
                  onClick={() => setIsUpgrading(true)}
                >
                  Upgrade Now
                </Button>
              ) : (
                <div className="space-y-3 relative z-10 animate-in fade-in">
                  <p className="text-xs font-medium text-zinc-300 uppercase tracking-wider mb-2">Choose Account Type</p>
                  <Button 
                    className="w-full bg-white text-zinc-950 hover:bg-zinc-200 rounded-xl text-sm justify-start"
                    onClick={() => {
                      upgradeAccount('individual');
                      setIsUpgrading(false);
                    }}
                  >
                    <UserIcon className="w-4 h-4 mr-2" /> Individual (Solo)
                  </Button>
                  <Button 
                    className="w-full bg-white text-zinc-950 hover:bg-zinc-200 rounded-xl text-sm justify-start"
                    onClick={() => {
                      upgradeAccount('organization');
                      setIsUpgrading(false);
                    }}
                  >
                    <Users className="w-4 h-4 mr-2" /> Organization (Team)
                  </Button>
                  <Button variant="ghost" size="sm" className="w-full text-zinc-400 hover:text-white mt-2" onClick={() => setIsUpgrading(false)}>Cancel</Button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Main Content Area - Navigation Menu */}
        <div className="w-full md:w-2/3">
          <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden">
            
            <div className="p-6 border-b border-zinc-100">
              <h2 className="text-xl font-semibold">Account Menu</h2>
            </div>

            <div className="divide-y divide-zinc-100">
              
              {/* Common Items */}
              <button onClick={() => navigate("/profile/edit")} className="w-full flex items-center justify-between p-6 hover:bg-zinc-50 transition-colors text-left group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all">
                    <Settings className="w-5 h-5 text-zinc-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-zinc-900">Edit Profile</h3>
                    <p className="text-sm text-zinc-500">Personal details, public info, and reviews</p>
                  </div>
                </div>
              </button>

              <button onClick={() => navigate("/profile/bookings")} className="w-full flex items-center justify-between p-6 hover:bg-zinc-50 transition-colors text-left group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all">
                    <Calendar className="w-5 h-5 text-zinc-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-zinc-900">Booking History</h3>
                    <p className="text-sm text-zinc-500">View past and upcoming appointments</p>
                  </div>
                </div>
              </button>

              {/* Professional Items */}
              {isPro && (
                <>
                  <button onClick={() => navigate("/profile/services")} className="w-full flex items-center justify-between p-6 hover:bg-zinc-50 transition-colors text-left group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all">
                        <Briefcase className="w-5 h-5 text-zinc-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-zinc-900">Services & Portfolio</h3>
                        <p className="text-sm text-zinc-500">Manage your offerings and lookbook</p>
                      </div>
                    </div>
                  </button>

                  {user.role === 'organization' && (
                    <button onClick={() => navigate("/profile/team")} className="w-full flex items-center justify-between p-6 hover:bg-zinc-50 transition-colors text-left group">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all">
                          <Users className="w-5 h-5 text-zinc-600" />
                        </div>
                        <div>
                          <h3 className="font-medium text-zinc-900">Team Members</h3>
                          <p className="text-sm text-zinc-500">Manage staff and roles</p>
                        </div>
                      </div>
                    </button>
                  )}

                  <button onClick={() => navigate("/profile/analytics")} className="w-full flex items-center justify-between p-6 hover:bg-zinc-50 transition-colors text-left group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all">
                        <BarChart3 className="w-5 h-5 text-zinc-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-zinc-900">Analytics</h3>
                        <p className="text-sm text-zinc-500">Views, bookings, and revenue insights</p>
                      </div>
                    </div>
                  </button>

                  <button onClick={() => navigate("/profile/payments")} className="w-full flex items-center justify-between p-6 hover:bg-zinc-50 transition-colors text-left group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all">
                        <CreditCard className="w-5 h-5 text-zinc-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-zinc-900">Payments</h3>
                        <p className="text-sm text-zinc-500">Bank details and payout settings</p>
                      </div>
                    </div>
                  </button>

                  <button onClick={() => navigate("/profile/subscription")} className="w-full flex items-center justify-between p-6 hover:bg-zinc-50 transition-colors text-left group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all">
                        <ShieldCheck className="w-5 h-5 text-zinc-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-zinc-900">Subscription</h3>
                        <p className="text-sm text-zinc-500">Manage your ₦3,500/month plan</p>
                      </div>
                    </div>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
