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
