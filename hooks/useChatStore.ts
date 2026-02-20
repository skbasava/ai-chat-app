import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Chat {
  id: string
  title: string
  createdAt: Date
  model: string
}

interface ChatStore {
  chats: Chat[]
  activeChatId: string | null
  sidebarOpen: boolean
  setChats: (chats: Chat[]) => void
  setActiveChatId: (id: string) => void
  addChat: (chat: Chat) => void
  updateChat: (id: string, updates: Partial<Chat>) => void
  deleteChat: (id: string) => void
  toggleSidebar: () => void
}

export const useChatStore = create<ChatStore>()(
  persist(
    (set) => ({
      chats: [],
      activeChatId: null,
      sidebarOpen: true,
      
      // Fixed: Properly set chats
      setChats: (chats) => set({ chats }),
      
      // Fixed: Properly set activeChatId
      setActiveChatId: (id) => set({ activeChatId: id }),
      
      // Fixed: Add chat with proper syntax
      addChat: (chat) => set((state) => ({ 
        chats: [chat, ...state.chats] 
      })),
      
      // Fixed: Update chat with proper syntax
      updateChat: (id, updates) =>
        set((state) => ({
          chats: state.chats.map((c) => 
            c.id === id ? { ...c, ...updates } : c
          ),
        })),
      
      // Fixed: Delete chat with proper syntax
      deleteChat: (id) =>
        set((state) => ({
          chats: state.chats.filter((c) => c.id !== id),
          activeChatId: state.activeChatId === id ? null : state.activeChatId,
        })),
      
      // Fixed: Toggle sidebar
      toggleSidebar: () => set((state) => ({ 
        sidebarOpen: !state.sidebarOpen 
      })),
    }),
    { 
      name: 'chat-storage',
      // Only persist these fields
      partialize: (state) => ({ 
        chats: state.chats,
        activeChatId: state.activeChatId 
      }),
    }
  )
)
