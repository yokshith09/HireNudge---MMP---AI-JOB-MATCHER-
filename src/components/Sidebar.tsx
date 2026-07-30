"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, FileText, Target, Settings, Layers } from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Resume", href: "/", icon: FileText },
    { name: "Matches", href: "/matches", icon: Target },
    { name: "Tracker", href: "/tracker", icon: Briefcase },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <div className="w-64 h-screen bg-slate-50/50 border-r border-slate-200 flex flex-col fixed left-0 top-0 z-10">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white shadow-sm">
          <Layers size={18} />
        </div>
        <span className="font-semibold text-lg text-slate-900 tracking-tight">HireNudge</span>
      </div>
      
      <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`group flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 text-sm font-medium ${
                isActive
                  ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/50"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <item.icon size={18} className={`transition-transform duration-200 group-hover:scale-110 ${isActive ? "text-slate-900" : "text-slate-400 group-hover:text-slate-600"}`} />
              {item.name}
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-slate-200">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-700 font-medium text-xs">
            JD
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-slate-900">Jane Doe</span>
            <span className="text-xs text-slate-500">Free Plan</span>
          </div>
        </div>
      </div>
    </div>
  );
}
