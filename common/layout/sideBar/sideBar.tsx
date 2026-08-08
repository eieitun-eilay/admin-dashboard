import React from 'react';
import Link from 'next/link';

interface SidebarItemProps {
  label: string;
  href: string;
  icon?: React.ReactNode;
  isActive?: boolean;
  sectionTitle?: string; // Changed to sectionTitle to avoid naming conflicts
  hasSubmenu?: boolean;  
}

export function SidebarItem({ 
  label, 
  href, 
  icon, 
  isActive, 
  sectionTitle, 
  hasSubmenu 
}: SidebarItemProps) {
  return (
    <div className="w-full">
      {/* Renders the "Main Title" (e.g., CORE, INTERFACE) only if provided */}
      {sectionTitle && (
        <p className="px-6 pt-6 pb-2 text-xs font-bold text-gray-500 uppercase tracking-[0.2em]">
          {sectionTitle}
        </p>
      )}
      
      <Link
        href={href}
        className={`flex items-center px-6 py-3 transition-colors duration-200 group ${
          isActive 
            ? 'bg-white/5 text-white' 
            : 'text-gray-400 hover:text-white hover:bg-white/5'
        }`}
      >
        {/* Icon container matching the spacing in image_18f0e4.png */}
        {icon && (
          <span className={`mr-4 text-lg ${isActive ? 'opacity-100' : 'opacity-60'}`}>
            {icon}
          </span>
        )}
        
        <span className="text-sm font-medium flex-grow">{label}</span>
        
        {/* Right chevron for submenus as seen in figma UI */}
        {/* {hasSubmenu && (
          <HiChevronRight className="text-gray-600 group-hover:text-white transition-transform" />
        )} */}
        
        {/* Active indicator dot */}
        {isActive &&  (
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-md" />
        )}
      </Link>
    </div>
  );
}