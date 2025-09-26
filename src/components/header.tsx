import { SidebarTrigger } from '@/components/ui/sidebar'

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/95 backdrop-blur-sm px-4 sm:hidden">
      <SidebarTrigger />
    </header>
  )
}
