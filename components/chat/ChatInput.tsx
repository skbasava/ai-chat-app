'use client'

import { useState, useRef } from 'react'
import TextareaAutosize from 'react-textarea-autosize'
import { Button } from '@/components/ui/button'
import { Send, Square, RotateCw, Paperclip } from 'lucide-react'

interface ChatInputProps {
  onSend: (content: string) => void
  onStop?: () => void
  onRegenerate?: () => void
  isLoading: boolean
}

export function ChatInput({ onSend, onStop, onRegenerate, isLoading }: ChatInputProps) {
  const [input, setInput] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSubmit = () => {
    if (!input.trim() || isLoading) return
    onSend(input)
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="border-t p-4">
      <div className="relative flex max-w-3xl mx-auto items-end gap-2">
        <Button size="icon" variant="ghost" className="shrink-0" title="Attach file">
          <Paperclip className="h-5 w-5" />
        </Button>
        <div className="relative flex-1">
          <TextareaAutosize
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message AI..."
            className="max-h-[200px] w-full resize-none rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            disabled={isLoading}
          />
        </div>
        {isLoading ? (
          <Button size="icon" onClick={onStop} variant="destructive">
            <Square className="h-5 w-5" />
          </Button>
        ) : (
          <>
            <Button size="icon" onClick={handleSubmit} disabled={!input.trim()}>
              <Send className="h-5 w-5" />
            </Button>
            {onRegenerate && (
              <Button size="icon" variant="outline" onClick={onRegenerate}>
                <RotateCw className="h-5 w-5" />
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  )
}
