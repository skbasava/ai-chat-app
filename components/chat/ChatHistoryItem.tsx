'use client'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { MoreHorizontal, Pencil, Trash } from 'lucide-react'
import { useChatStore } from '@/hooks/useChatStore'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Input } from '@/components/ui/input'

export default function ChatHistoryItem({ chat }: { chat: any }) {
  const router = useRouter()
  const { activeChatId, deleteChat: deleteLocal, updateChat } = useChatStore()
  const [isEditing, setIsEditing] = useState(false)
  const [newTitle, setNewTitle] = useState(chat.title)

  const handleDelete = async () => {
    deleteLocal(chat.id)
    if (activeChatId === chat.id) {
      router.push('/chat/new')
    }
  }

  const handleRename = async () => {
    if (newTitle.trim() && newTitle !== chat.title) {
      updateChat(chat.id, { title: newTitle })
    }
    setIsEditing(false)
  }

  const isActive = activeChatId === chat.id

  return (
    <div
      className={cn(
        'group flex items-center rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground',
        isActive && 'bg-accent'
      )}
    >
      {isEditing ? (
        <Input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onBlur={handleRename}
          onKeyDown={(e) => e.key === 'Enter' && handleRename()}
          className="h-7 text-sm"
          autoFocus
        />
      ) : (
        <>
          <a href={`/chat/${chat.id}`} className="flex-1 truncate">
            {chat.title || 'New Chat'}
          </a>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setIsEditing(true)}>
                <Pencil className="mr-2 h-4 w-4" />
                Rename
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleDelete}>
                <Trash className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </>
      )}
    </div>
  )
}
