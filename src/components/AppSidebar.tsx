import { 
  LayoutDashboard, 
  Settings, 
  Users, 
  FileBarChart, 
  LogOut, 
  Bell,
  User,
  Zap,
  Gauge
} from "lucide-react";
import { NavLink } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const menuItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Device Details", url: "/devices", icon: Gauge },
  { title: "Users Management", url: "/users", icon: Users, adminOnly: true },
  { title: "Reports", url: "/reports", icon: FileBarChart },
];

export function AppSidebar() {
  const { open } = useSidebar();
  
  // Mock user data - in real app, this would come from auth context
  const user = {
    name: "Alex Johnson",
    email: "admin@energymonitor.com",
    avatar: "",
    role: "admin"
  };

  return (
    <Sidebar className={`${open ? "w-64" : "w-16"} transition-all duration-300`}>
      <SidebarHeader className="p-4">
        {open && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-energy-primary text-lg">EnergyMeter</h2>
              <p className="text-xs text-muted-foreground">Power Monitor</p>
            </div>
          </div>
        )}
        {!open && (
          <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow mx-auto">
            <Zap className="h-6 w-6 text-white" />
          </div>
        )}
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                // Hide admin-only items for non-admin users
                if (item.adminOnly && user.role !== "admin") return null;
                
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        end
                        className={({ isActive }) =>
                          `flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                            isActive
                              ? "bg-energy-primary/20 text-energy-primary font-semibold border-l-4 border-energy-primary shadow-md dark:bg-energy-accent/30 dark:text-energy-accent dark:border-energy-accent dark:shadow-glow"
                              : "hover:bg-sidebar-accent text-muted-foreground hover:text-foreground"
                          }`
                        }
                      >
                        <item.icon className="h-5 w-5" />
                        {open && <span className="font-medium">{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        {open && (
          <>
            <Separator className="mb-4" />
            <div className="flex items-center gap-3 mb-4">
              <Avatar className="w-10 h-10">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="bg-gradient-primary text-white">
                  {user.name.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-medium text-sm">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              className="w-full justify-start gap-2 text-destructive border-destructive/20 hover:bg-destructive/5"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </>
        )}
        {!open && (
          <div className="flex flex-col gap-2 items-center">
            <Avatar className="w-8 h-8">
              <AvatarImage src={user.avatar} />
              <AvatarFallback className="bg-gradient-primary text-white text-xs">
                {user.name.split(" ").map(n => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <Button variant="ghost" size="sm">
              <LogOut className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}