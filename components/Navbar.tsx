"use client";

import { Search, House, ArrowDownToLine, Bell, Users, LogIn } from "lucide-react";
import { signInWithPopup, signOut, onAuthStateChanged, User } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { useState, useEffect } from "react";
import Image from "next/image";

interface NavbarProps {
  onSearch: (query: string) => void;
}

export default function Navbar({ onSearch }: NavbarProps) {
  const [user, setUser] = useState<User | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  const handleLogin = async () => {
    if (!auth) {
      alert("Firebase is not configured. Please add your credentials to .env.local");
      return;
    }
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 glass-topbar flex items-center justify-between px-6 z-50">
      {/* Left side: Logo */}
      <div className="flex items-center gap-2">
        <div className="bg-white rounded-full p-1">
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-black fill-current">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.49 17.31c-.216.353-.675.465-1.028.249-2.86-1.745-6.462-2.14-10.704-1.17-.404.093-.807-.16-.9-.563-.093-.404.16-.807.563-.9 4.643-1.062 8.636-.61 11.82 1.334.353.216.465.675.249 1.028zm1.465-3.267c-.273.443-.85.584-1.293.31-3.272-2.012-8.262-2.595-12.13-1.42-.5.152-1.027-.13-1.18-.63-.15-.5.13-1.026.63-1.18 4.417-1.34 9.907-.69 13.663 1.62.443.273.584.85.31 1.293zm.127-3.41c-3.924-2.33-10.39-2.545-14.165-1.4-1.13.344-1.75-.29-2.094-1.42-.344-1.13.29-1.75 1.42-2.094 4.34-1.32 11.487-1.07 16.006 1.61 1.01.6 1.34 1.91.74 2.92-.6 1.01-1.91 1.34-2.92.74l.013-.366z"/>
          </svg>
        </div>
        <span className="font-bold text-xl tracking-tight hidden md:block">Spotify Pro</span>
      </div>

      {/* Center: Search & Navigation */}
      <div className="flex items-center gap-4 flex-1 max-w-2xl justify-center px-4">
        <button 
          suppressHydrationWarning
          className="bg-spotify-light-zinc p-3 rounded-full hover:scale-105 transition-transform"
        >
          <House className="w-6 h-6 text-white" />
        </button>
        <div className="relative flex-1 group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-spotify-text-secondary group-focus-within:text-white transition-colors" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            suppressHydrationWarning
            className="block w-full pl-10 pr-3 py-3 bg-spotify-light-zinc border-none rounded-full text-sm placeholder-spotify-text-secondary text-white focus:ring-2 focus:ring-white transition-all hover:bg-spotify-card-hover"
            placeholder="What do you want to play?"
          />
        </div>
      </div>

      {/* Right side: Auth & Actions */}
      <div className="flex items-center gap-4">
        <div className="hidden lg:flex items-center gap-6 text-sm font-bold text-spotify-text-secondary">
          <button suppressHydrationWarning className="hover:text-white transition-colors">Premium</button>
          <button suppressHydrationWarning className="hover:text-white transition-colors">Support</button>
          <button suppressHydrationWarning className="hover:text-white transition-colors">Download</button>
        </div>
        
        <div className="h-6 w-[1px] bg-spotify-light-zinc mx-2 hidden lg:block"></div>

        {user ? (
          <div className="flex items-center gap-4">
            <button 
              suppressHydrationWarning
              className="flex items-center gap-1 text-sm font-bold hover:scale-105 transition-transform"
            >
              <ArrowDownToLine className="w-5 h-5" />
              <span className="hidden sm:inline">Install App</span>
            </button>
            <div className="relative group">
              <button 
                suppressHydrationWarning
                className="w-10 h-10 rounded-full overflow-hidden border-2 border-transparent hover:border-white transition-all"
              >
                <Image 
                  src={user.photoURL || "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y"} 
                  alt={user.displayName || "User"} 
                  width={40} 
                  height={40}
                />
              </button>
              <div className="absolute right-0 top-12 w-48 bg-spotify-card rounded-md shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto p-1 border border-zinc-800">
                <button 
                  onClick={handleLogout}
                  suppressHydrationWarning
                  className="w-full text-left px-4 py-2 text-sm hover:bg-spotify-card-hover rounded"
                >
                  Log out
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <button suppressHydrationWarning className="text-spotify-text-secondary font-bold hover:text-white transition-colors text-sm">Sign up</button>
            <button 
              onClick={handleLogin}
              suppressHydrationWarning
              className="bg-white text-black font-bold px-8 py-3 rounded-full hover:scale-105 transition-transform text-sm"
            >
              Log in
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
