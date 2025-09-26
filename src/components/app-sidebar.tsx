'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, BookOpen, Smile, LineChart } from 'lucide-react'
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar'
import { Logo } from '@/components/logo'

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: Home, tooltip: 'Dashboard' },
  { href: '/playbook', label: 'Playbook', icon: BookOpen, tooltip: 'Parenting Playbook' },
  { href: '/humor', label: 'Humor Vault', icon: Smile, tooltip: 'Humor Vault' },
  { href: '/progress', label: 'Progress', icon: LineChart, tooltip: 'My Progress' },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-3">
          <Logo className="size-8 shrink-0" />
          <span className="text-xl font-semibold text-foreground font-headline group-data-[collapsible=icon]:hidden">
            Calm & Chuckles
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(link.href)}
                tooltip={link.tooltip}
              >
                <Link href={link.href}>
                  <link.icon />
                  <span>{link.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  )
}
