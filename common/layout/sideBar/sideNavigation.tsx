import { SidebarItem } from "@/common/layout/sideBar/sideBar";
import { Menu, MenuIcon } from "lucide-react";

export default function sideNavigation() {
  return (
    <aside className="w-64 h-screen bg-gray-900 flex flex-col">
      {/* Group 1 */}
      {/* <SidebarItem 
        sectionTitle="Core" 
        label="Dashboard" 
        href="/dashboard" 
        icon={<Menu />} 
        isActive 
      /> */}
       <SidebarItem 
        sectionTitle="Interface" 
        label="Layouts" 
        href="/layouts" 
        icon={< Menu/>} 
        hasSubmenu 
      />

      {/* Group 2 */}
      <SidebarItem 
        sectionTitle="Interface" 
        label="Users" 
        href="/users" 
        icon={< Menu/>} 
        hasSubmenu 
      />
      <SidebarItem 
        label="Pages" 
        href="/pages" 
        icon={< Menu/>} 
        hasSubmenu 
      />
    </aside>
  );
}