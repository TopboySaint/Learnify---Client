"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  Settings, 
  LogOut,
  GraduationCap,
  BarChart3,
  Video,
  MessageSquare,
  DollarSign
} from "lucide-react";

export default function InstructorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navigation = [
    { name: 'Dashboard', href: '/instructor/dashboard', icon: LayoutDashboard },
    { name: 'My Courses', href: '/instructor/dashboard/courses', icon: BookOpen },
    { name: 'Students', href: '/instructor/dashboard/students', icon: Users },
    { name: 'Analytics', href: '/instructor/dashboard/analytics', icon: BarChart3 },
    { name: 'Revenue', href: '/instructor/dashboard/revenue', icon: DollarSign },
    { name: 'Messages', href: '/instructor/dashboard/messages', icon: MessageSquare },
    { name: 'Resources', href: '/instructor/dashboard/resources', icon: Video },
    { name: 'Settings', href: '/instructor/dashboard/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 w-64 bg-gradient-to-b from-purple-900 via-purple-800 to-indigo-900 text-white shadow-xl z-50">
        {/* Logo */}
        <div className="p-6 border-b border-purple-700">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="bg-white p-2 rounded-lg group-hover:scale-110 transition-transform">
              <GraduationCap className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <div className="text-xs text-purple-300 font-medium">Instructor Portal</div>
              <div className="text-lg font-bold">Learnify</div>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-white text-purple-900 shadow-lg'
                    : 'text-purple-100 hover:bg-purple-800 hover:text-white'
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-purple-700">
          <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-purple-100 hover:bg-purple-800 hover:text-white transition-all">
            <LogOut className="h-5 w-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="ml-64">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="px-8 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Instructor Dashboard</h1>
              <p className="text-sm text-gray-500">Manage your courses and track your success</p>
            </div>
            
            {/* Profile */}
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <MessageSquare className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
              </button>
              
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-900">John Doe</div>
                  <div className="text-xs text-gray-500">Instructor</div>
                </div>
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-400 to-indigo-400 flex items-center justify-center text-white font-bold">
                  JD
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
