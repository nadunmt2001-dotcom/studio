"use client"

import React from 'react';
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem, 
  SidebarProvider,
  SidebarInset,
  SidebarTrigger
} from "@/components/ui/sidebar";
import { 
  LayoutDashboard, 
  Users, 
  Wrench, 
  FileText, 
  Package, 
  BarChart3, 
  Settings, 
  LogOut,
  Bell,
  Search,
  UserCircle
} from 'lucide-react';
import { useRole } from '@/components/providers/RoleProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { role, setRole } = useRole();
  const pathname = usePathname();

  const navItems = [
    { title: "Dashboard", icon: LayoutDashboard, href: "/dashboard", roles: ["Admin", "Coordinator", "Technician", "Manager"] },
    { title: "Service Calls", icon: Wrench, href: "/calls", roles: ["Admin", "Coordinator", "Technician"] },
    { title: "Customers", icon: Users, href: "/customers", roles: ["Admin", "Coordinator", "Manager"] },
    { title: "Inventory", icon: Package, href: "/inventory", roles: ["Admin", "Technician", "Manager"] },
    { title: "Quotations", icon: FileText, href: "/quotations", roles: ["Admin", "Technician", "Coordinator"] },
    { title: "Reports", icon: BarChart3, href: "/reports", roles: ["Admin", "Manager"] },
    { title: "Settings", icon: Settings, href: "/settings", roles: ["Admin"] },
  ];

  const filteredNav = navItems.filter(item => item.roles.includes(role));

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar className="border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
          <SidebarHeader className="p-4 flex flex-row items-center gap-2">
            <div className="bg-primary p-2 rounded-lg">
              <Wrench className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="font-headline font-bold text-lg leading-tight tracking-tight">QuestFlow</span>
              <span className="text-xs opacity-60">Enterprise v2.0</span>
            </div>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="px-4 text-sidebar-foreground/40 font-semibold uppercase text-[10px] tracking-widest">
                Navigation
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {filteredNav.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        isActive={pathname === item.href}
                        className={`hover:bg-sidebar-accent transition-colors ${pathname === item.href ? 'bg-sidebar-accent text-white' : ''}`}
                      >
                        <Link href={item.href} className="flex items-center gap-3 px-4 py-2">
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="p-4 border-t border-sidebar-border">
            <div className="flex items-center gap-3 px-2 py-1">
              <UserCircle className="w-8 h-8 opacity-60" />
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-medium truncate">Demo User</span>
                <span className="text-[10px] opacity-60 uppercase">{role}</span>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex flex-col bg-background">
          <header className="h-16 border-b flex items-center justify-between px-6 bg-white/50 backdrop-blur-md sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="hidden md:flex relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search calls, assets..." 
                  className="pl-9 bg-muted/50 border-none shadow-none focus-visible:ring-1 focus-visible:ring-primary h-9" 
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="hidden sm:flex border-primary/20 hover:bg-primary/5 text-primary">
                    Switch Role: {role}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Change Role (Demo)</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setRole('Admin')}>Administrator</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setRole('Coordinator')}>Coordinator</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setRole('Technician')}>Technician</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setRole('Manager')}>Manager</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-background" />
              </Button>

              <div className="w-px h-6 bg-border mx-2" />

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-9 w-9 rounded-full p-0 overflow-hidden border">
                    <img src="https://picsum.photos/seed/user123/100/100" alt="Avatar" data-ai-hint="user avatar" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile Settings</DropdownMenuItem>
                  <DropdownMenuItem>Performance KPI</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">
                    <LogOut className="mr-2 w-4 h-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          <main className="flex-1 p-6 md:p-8 overflow-y-auto">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}