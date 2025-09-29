import { Clock, Moon, Sun, Bell, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useTheme } from "next-themes";
import { useMeterData } from "@/hooks/useMeterData";
import { useNotifications } from "@/hooks/useNotifications";
import { NotificationSidebar } from "@/components/NotificationSidebar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useState } from "react";

export function DashboardHeader() {
  const { meters, lastUpdate, refreshRate, setRefreshRate } = useMeterData();
  const { theme, setTheme } = useTheme();
  const { unreadCount } = useNotifications();
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  // Count active meters
  const activeMeters = meters.filter(meter => meter.status === 'online').length;

  return (
    <header className="bg-white/95 dark:bg-background/95 backdrop-blur-sm border-b border-border/50 shadow-lg px-6 py-4 sticky top-0 z-50 transition-colors duration-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <SidebarTrigger />
          <div>
            <h1 className="text-2xl font-bold text-energy-primary">
              Power Monitoring System
            </h1>
            <p className="text-sm text-muted-foreground">Real-time energy consumption dashboard</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="font-medium">Connected Meters: {activeMeters}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span className="font-medium">Last Update: {lastUpdate.toLocaleDateString()} {lastUpdate.toLocaleTimeString()}</span>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:bg-energy-secondary/10 transition-colors border border-border/50 rounded-lg shadow-sm bg-background/50 backdrop-blur-sm"
              >
                <span className="font-medium">{refreshRate === 30000 ? "30 sec" : "1 min"}</span>
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              align="end" 
              className="w-24 bg-background/95 backdrop-blur-sm border border-border/50 shadow-lg rounded-lg"
            >
              <DropdownMenuItem 
                onClick={() => setRefreshRate(30000)}
                className="text-sm font-medium cursor-pointer hover:bg-energy-secondary/10 focus:bg-energy-secondary/10"
              >
                30 sec
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => setRefreshRate(60000)}
                className="text-sm font-medium cursor-pointer hover:bg-energy-secondary/10 focus:bg-energy-secondary/10"
              >
                1 min
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Button
            variant="ghost" 
            size="sm" 
            onClick={() => setIsNotificationOpen(true)}
            className="relative hover:bg-energy-secondary/10 transition-colors"
          >
            <Bell className="h-5 w-5 text-energy-primary dark:text-energy-accent" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 bg-energy-danger text-white text-xs font-bold rounded-full flex items-center justify-center">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="hover:bg-energy-secondary/10 transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5 text-energy-accent" />
            ) : (
              <Moon className="h-5 w-5 text-energy-primary" />
            )}
          </Button>
        </div>
      </div>
      
      <NotificationSidebar 
        isOpen={isNotificationOpen} 
        onClose={() => setIsNotificationOpen(false)} 
      />
    </header>
  );
}