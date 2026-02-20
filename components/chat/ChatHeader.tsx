'use client'

import { ModelSelector } from './ModelSelector'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'
import { useChatStore } from '@/hooks/useChatStore'

export function ChatHeader() {
  const { toggleSidebar } = useChatStore()

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4">
      <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleSidebar}>
        <Menu className="h-5 w-5" />
      </Button>
      <div className="flex-1" />
      <ModelSelector />
      <ThemeToggle />
    </header>
  )
}
