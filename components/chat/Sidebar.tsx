'use client'

import { useEffect, useRef } from 'react'
import { useChatStore } from '@/hooks/useChatStore'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Menu } from 'lucide-react'
import ChatHistoryItem from './ChatHistoryItem'

export function Sidebar({ initialChats }: { initialChats: any[] }) {
  const { chats, setChats } = useChatStore()
  const initialized = useRef(false)

  // Only set initial chats once
  useEffect(() => {
    if (!initialized.current && initialChats.length > 0) {
      setChats(initialChats)
      initialized.current = true
    }
  }, [initialChats, setChats])

  const content = (
    <div className="flex h-full flex-col gap-2 p-4">
      <Button variant="outline" className="w-full justify-start" asChild>
        <a href="/chat/new">+ New Chat</a>
      </Button>
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-1">
          {chats.map((chat) => (
            <ChatHistoryItem key={chat.id} chat={chat} />
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <>
      <aside className="hidden w-64 border-r md:block h-screen overflow-hidden">
        {content}
      </aside>
      <Sheet>
        <SheetTrigger asChild className="md:hidden">
          <Button variant="ghost" size="icon" className="absolute left-2 top-3">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-0">
          {content}
        </SheetContent>
      </Sheet>
    </>
  )
}
