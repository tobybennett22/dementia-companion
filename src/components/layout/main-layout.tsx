"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
  BookOpenText,
  BrainCircuit,
  HeartHandshake,
  Home,
  Sparkles,
  Type,
  Users,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/education", label: "Dementia Education", icon: BookOpenText },
  { href: "/strategies", label: "Independence Strategies", icon: HeartHandshake },
  { href: "/support", label: "Support Directory", icon: Users },
  { href: "/exercises", label: "Confidence Exercises", icon: Sparkles },
];

const LARGE_TEXT_KEY = "dementia-companion-large-text";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [largeText, setLargeText] = React.useState(false);

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(LARGE_TEXT_KEY) === "true";
      setLargeText(saved);
      document.documentElement.classList.toggle("large-text", saved);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleLargeText = () => {
    const next = !largeText;
    setLargeText(next);
    document.documentElement.classList.toggle("large-text", next);
    try {
      localStorage.setItem(LARGE_TEXT_KEY, String(next));
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <SidebarProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground focus:shadow-md"
      >
        Skip to main content
      </a>
      <Sidebar>
        <SidebarHeader>
          <Link href="/" className="flex items-center gap-2 p-2 rounded-md hover:bg-sidebar-accent transition-colors">
            <BrainCircuit className="w-8 h-8 text-accent shrink-0" />
            <span className="text-xl font-semibold font-headline">Dementia Companion</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={{
                    children: item.label,
                    className: "bg-primary text-primary-foreground",
                  }}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-3 border-t border-sidebar-border">
          <Button
            type="button"
            variant={largeText ? "default" : "outline"}
            size="sm"
            onClick={toggleLargeText}
            aria-pressed={largeText}
            className="w-full justify-start gap-2"
          >
            <Type className="h-4 w-4 shrink-0" />
            <span>{largeText ? "Large Text: On" : "Large Text: Off"}</span>
          </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-4 border-b md:hidden sticky top-0 bg-background/80 backdrop-blur-sm z-10">
          <div className="flex items-center">
            <SidebarTrigger />
            <span className="ml-4 text-lg font-semibold font-headline">Dementia Companion</span>
          </div>
          <Button
            type="button"
            variant={largeText ? "default" : "outline"}
            size="sm"
            onClick={toggleLargeText}
            aria-pressed={largeText}
            aria-label={largeText ? "Disable large text" : "Enable large text"}
          >
            <Type className="h-4 w-4 mr-1" />
            {largeText ? "Aa+" : "Aa"}
          </Button>
        </header>
        <main id="main-content" className="flex-1 p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
