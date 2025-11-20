import React from "react";
import { Home, Bell, MessageCircle, User } from "lucide-react";

const Header = () => {
  return (
    <header className="w-full bg-[#08979C] py-3 px-6 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        
        <h1 className="text-white font-bold text-3xl tracking-wide">
          MZONE
        </h1>

        {/* Icons + Button */}
        <div className="flex items-center gap-4">

          {/* Home Icon */}
          <div className="bg-white/20 p-2 rounded-full hover:bg-white/30 cursor-pointer">
            <Home className="w-5 h-5 text-white" />
          </div>

          {/* Bell Icon */}
          <div className="bg-white/20 p-2 rounded-full hover:bg-white/30 cursor-pointer">
            <Bell className="w-5 h-5 text-white" />
          </div>

          {/* Message Icon */}
          <div className="bg-white/20 p-2 rounded-full hover:bg-white/30 cursor-pointer">
            <MessageCircle className="w-5 h-5 text-white" />
          </div>

          {/* User Icon Circle */}
          <div className="bg-[#F5A623] p-2 rounded-full hover:opacity-90 cursor-pointer">
            <User className="w-5 h-5 text-white" />
          </div>

          {/* Start Selling Button */}
          <button className="bg-white text-black px-4 py-1.5 font-semibold rounded-md shadow hover:bg-gray-100">
            Start Selling
          </button>

        </div>
      </div>
    </header>
  );
};

export default Header;