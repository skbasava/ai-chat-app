'use client';

import { useParams } from 'next/navigation';
import { MessageList } from '@/components/chat/MessageList';
import { ChatInput } from '@/components/chat/ChatInput';
import { useEffect } from 'react';
import { useChatStore } from '@/hooks/useChatStore';
import { useWebSocketChat } from '@/hooks/useWebSocketChat';

// Mock functions for now
const saveMessage = async (chatId: string, message: any) => {
  console.log('Saving message:', { chatId, message });
};

const generateTitle = async (content: string): Promise<string> => {
  const words = content.split(' ').slice(0, 5).join(' ');
  return words.length > 30 ? words.substring(0, 30) + '...' : words || 'New Chat';
};

export default function ChatPage() {
  const { id } = useParams();
  const { activeChatId, setActiveChatId, updateChat } = useChatStore();

  const {
    messages,
    input,
    setInput,
    isLoading,
    error,
    connectionStatus,
    sendMessage,
    stop,
    reload,
  } = useWebSocketChat({
    onFinish: async (message) => {
      await saveMessage(id as string, message);
      if (messages.length === 0) {
        const title = await generateTitle(message.content);
        updateChat(id as string, { title });
      }
    },
  });

  useEffect(() => {
    setActiveChatId(id as string);
  }, [id, setActiveChatId]);

  return (
    <div className="flex h-full flex-col">
      {/* Connection Status Bar */}
      {connectionStatus && connectionStatus !== 'connected' && (
        <div className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 text-xs py-1 px-4 text-center">
          {connectionStatus === 'connecting' ? '🔄 Connecting to AI server...' : 
           '⚠️ Using mock mode. Connect a WebSocket server for real AI responses.'}
        </div>
      )}
      
      {error && (
        <div className="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200 text-sm py-2 px-4 text-center">
          ⚠️ {error}
        </div>
      )}
      
      <MessageList messages={messages} isLoading={isLoading} />
      <ChatInput
        onSend={(content) => sendMessage(content)}
        onStop={stop}
        onRegenerate={reload}
        isLoading={isLoading}
      />
    </div>
  );
}
