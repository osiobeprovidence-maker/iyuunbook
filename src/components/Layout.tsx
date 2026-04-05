import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { Compass, User, LogOut, LogIn } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";
import { useAuth } from "@/src/lib/AuthContext";

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-950 flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-950 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg leading-none">i</span>
            </div>
            <span className="font-semibold text-xl tracking-tight">iyuun.book</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              to="/" 
              className={cn(
                "text-sm font-medium transition-colors hover:text-zinc-950",
                location.pathname === "/" ? "text-zinc-950" : "text-zinc-500"
              )}
            >
              Lookbook
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              {user ? (
                <div className="flex items-center gap-4">
                  <button 
                    onClick={handleLogout}
                    className="text-sm font-medium text-zinc-500 hover:text-zinc-950 flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Log out
                  </button>
                  <Link to="/profile">
                    <Avatar className="w-8 h-8 border border-zinc-200 cursor-pointer hover:opacity-80 transition-opacity">
                      <AvatarImage src={user.avatarUrl} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Link>
                </div>
              ) : (
                <>
                  <Link 
                    to="/auth"
                    className="text-sm font-medium text-zinc-500 hover:text-zinc-950 mr-4"
                  >
                    Log in
                  </Link>
                  <Link 
                    to="/auth"
                    className="inline-flex h-9 items-center justify-center rounded-full bg-zinc-950 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900"
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 border-t border-zinc-200 bg-white pb-safe z-50">
        <div className="flex justify-around items-center h-16">
          <Link 
            to="/" 
            className={cn(
              "flex flex-col items-center justify-center w-full h-full gap-1",
              location.pathname === "/" ? "text-zinc-950" : "text-zinc-500"
            )}
          >
            <Compass className="w-5 h-5" />
            <span className="text-[10px] font-medium">Explore</span>
          </Link>
          
          {user ? (
            <>
              <Link 
                to="/profile" 
                className={cn(
                  "flex flex-col items-center justify-center w-full h-full gap-1",
                  location.pathname.startsWith("/profile") ? "text-zinc-950" : "text-zinc-500"
                )}
              >
                <User className="w-5 h-5" />
                <span className="text-[10px] font-medium">Profile</span>
              </Link>
              <button 
                onClick={handleLogout}
                className="flex flex-col items-center justify-center w-full h-full gap-1 text-zinc-500"
              >
                <LogOut className="w-5 h-5" />
                <span className="text-[10px] font-medium">Log out</span>
              </button>
            </>
          ) : (
            <Link 
              to="/auth"
              className="flex flex-col items-center justify-center w-full h-full gap-1 text-zinc-500"
            >
              <LogIn className="w-5 h-5" />
              <span className="text-[10px] font-medium">Log in</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
