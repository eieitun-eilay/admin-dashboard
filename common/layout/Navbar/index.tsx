import React from 'react';
import { Search, User, ChevronDown } from 'lucide-react';

interface NavbarProps {
  brandName?: string;
}

export function Navbar({ brandName = "Start Bootstrap" }: NavbarProps) {
  return (
    <nav className="h-14 bg-[#343a40] flex items-center justify-between px-4 w-full">
      {/* Left Side: Brand Name */}
      <div className="flex items-center">
        <span className="text-white font-semibold text-lg mr-8">
          {brandName}
        </span>
      </div>

      {/* Right Side: Search and Profile */}
      <div className="flex items-center space-x-4 grow justify-end">
        
        {/* Search Bar Group */}
        {/* <div className="relative flex items-center w-full max-w-sm">
          <input
            type="text"
            placeholder="Search for..."
            className="w-full bg-white text-sm px-4 py-1.5 rounded-l-md focus:outline-none"
          />
          <button className="bg-blue-500 hover:bg-blue-600 p-2 rounded-r-md transition-colors">
            <Search className="w-4 h-4 text-white" />
          </button>
        </div> */}

        {/* User Profile Dropdown */}
        <div className="flex items-center text-gray-400 hover:text-white cursor-pointer ml-4">
          <User className="w-5 h-5" />
          <ChevronDown className="w-4 h-4 ml-1" />
        </div>
      </div>
    </nav>
  );
}