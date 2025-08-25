
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Activity,
  BookOpen,
  FileText,
  Home,
  MessageSquare,
  Stethoscope,
  Users,
  Smartphone,
  Hospital,
} from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

const menuItems = [
  { href: '/dashboard', label: '仪表盘', icon: Home },
  { href: '/dashboard/activities', label: '活动', icon: Activity },
  { href: '/dashboard/visits', label: '就诊记录', icon: FileText },
  { href: '/dashboard/patients', label: '患者', icon: Users },
  { href: '/dashboard/doctors', label: '医生', icon: Stethoscope },
  { href: '/dashboard/hospitals', label: '医院', icon: Hospital },
  { href: '/dashboard/knowledge', label: '知识库', icon: BookOpen },
  { href: '/dashboard/messages', label: '消息', icon: MessageSquare },
  { href: '/dashboard/mobile', label: '移动部分', icon: Smartphone },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const getPageTitle = () => {
    if (pathname === '/dashboard') return '仪表盘';
    const currentItem = menuItems.find((item) => pathname.startsWith(item.href) && item.href !== '/dashboard');
    return currentItem ? currentItem.label : '仪表盘';
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Stethoscope className="h-6 w-6" />
            </div>
            <span className="text-lg font-semibold text-primary">CareConnect Lite</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <Link href={item.href} passHref>
                  <SidebarMenuButton
                    isActive={pathname.startsWith(item.href)}
                    tooltip={{ children: item.label }}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
            <div className="flex items-center gap-3 p-2 rounded-md transition-colors">
                <Avatar>
                    <AvatarImage src="https://placehold.co/40x40.png" alt="史密斯医生" data-ai-hint="doctor portrait" />
                    <AvatarFallback>S</AvatarFallback>
                </Avatar>
                <div className="flex flex-col text-sm overflow-hidden">
                    <span className="font-semibold truncate">史密斯医生</span>
                    <span className="text-muted-foreground truncate">心脏病专家</span>
                </div>
            </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="md:hidden" />
            <h1 className="text-xl font-semibold">
              {getPageTitle()}
            </h1>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 sm:p-6">
            <div className="fade-in">{children}</div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
