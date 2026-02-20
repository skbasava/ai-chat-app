#!/bin/bash

# Create app/globals.css
cat > app/globals.css << 'EOF'
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 222.2 47.4% 11.2%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 222.2 84% 4.9%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 212.7 26.8% 83.9%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
EOF

# Create app/layout.tsx
cat > app/layout.tsx << 'EOF'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers/Providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI Chat App',
  description: 'A ChatGPT-like AI chat application',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
EOF

# Create app/(chat)/layout.tsx
cat > app/\(chat\)/layout.tsx << 'EOF'
import { ChatLayout } from '@/components/chat/ChatLayout'

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ChatLayout>{children}</ChatLayout>
}
EOF

# Create app/(chat)/page.tsx
cat > app/\(chat\)/page.tsx << 'EOF'
import { redirect } from 'next/navigation'

export default async function ChatIndexPage() {
  redirect('/chat/new')
}
EOF

# Create app/actions/chat-actions.ts
cat > app/actions/chat-actions.ts << 'EOF'
'use server'

import { prisma } from '@/lib/db/prisma'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

const renameSchema = z.object({
  chatId: z.string(),
  title: z.string().min(1).max(100),
})

export async function renameChat(chatId: string, title: string) {
  const validated = renameSchema.parse({ chatId, title })
  await prisma.chat.update({
    where: { id: validated.chatId },
    data: { title: validated.title },
  })
  revalidatePath('/')
}

export async function deleteChat(chatId: string) {
  await prisma.chat.delete({ where: { id: chatId } })
  revalidatePath('/')
}

export async function saveMessage(chatId: string, message: any) {
  await prisma.message.create({
    data: {
      role: message.role,
      content: message.content,
      chatId,
    },
  })
  revalidatePath(`/chat/${chatId}`)
}

export async function generateTitle(content: string): Promise<string> {
  const words = content.split(' ').slice(0, 5).join(' ')
  return words.length > 30 ? words.substring(0, 30) + '...' : words
}
EOF

# Create app/api/chat/route.ts
cat > app/api/chat/route.ts << 'EOF'
import { NextResponse } from 'next/server'

export const runtime = 'edge'

export async function POST(req: Request) {
  return NextResponse.json(
    { message: 'WebSocket is used for chat. Please connect via WebSocket instead.' },
    { status: 400 }
  )
}
EOF

echo "Part 3 complete: Created app directory files"
