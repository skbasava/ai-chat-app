'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: Date;
}

interface UseWebSocketChatOptions {
  onFinish?: (message: Message) => void;
}

export function useWebSocketChat({ onFinish }: UseWebSocketChatOptions = {}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected'>('disconnected');
  const wsRef = useRef<WebSocket | null>(null);
  const messageIdCounter = useRef(0);
  const mockMode = !process.env.NEXT_PUBLIC_WS_URL; // Use mock if no URL provided

  const generateId = () => `msg_${Date.now()}_${messageIdCounter.current++}`;

  // Mock response for development
  const getMockResponse = async (userMessage: string): Promise<string> => {
    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const responses = [
      "I understand your question. Let me help you with that.",
      "That's an interesting point! Here's what I think...",
      "Based on my analysis, I would suggest...",
      "Great question! The answer involves several factors...",
      "I'm here to help! Let me provide some information..."
    ];
    
    return responses[Math.floor(Math.random() * responses.length)] + 
           " (This is a mock response. Connect a WebSocket server for real AI responses.)";
  };

  useEffect(() => {
    // If in mock mode, don't try to connect
    if (mockMode) {
      console.log('Running in mock mode (no WebSocket URL provided)');
      setConnectionStatus('disconnected');
      return;
    }

    const wsUrl = process.env.NEXT_PUBLIC_WS_URL;
    if (!wsUrl) {
      setError('WebSocket URL not configured');
      return;
    }

    setConnectionStatus('connecting');
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log('WebSocket connected');
      setConnectionStatus('connected');
      setError(null);
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        if (data.type === 'token') {
          setMessages((prev) => {
            const last = prev[prev.length - 1];
            if (last && last.role === 'assistant') {
              return [
                ...prev.slice(0, -1),
                { ...last, content: last.content + data.content }
              ];
            } else {
              return [
                ...prev,
                {
                  id: generateId(),
                  role: 'assistant',
                  content: data.content,
                  createdAt: new Date(),
                }
              ];
            }
          });
        } else if (data.type === 'full') {
          const newMessage: Message = {
            id: generateId(),
            role: 'assistant',
            content: data.content,
            createdAt: new Date(),
          };
          setMessages((prev) => [...prev, newMessage]);
          setIsLoading(false);
          onFinish?.(newMessage);
        } else if (data.type === 'error') {
          setError(data.message);
          setIsLoading(false);
        }
      } catch (err) {
        console.error('Error parsing WebSocket message:', err);
      }
    };

    ws.onerror = (event) => {
      console.warn('WebSocket connection error - this is normal if your server is not running');
      setError('WebSocket connection error. Make sure your RAG system is running.');
      setConnectionStatus('disconnected');
    };

    ws.onclose = () => {
      console.log('WebSocket disconnected');
      setConnectionStatus('disconnected');
    };

    return () => {
      ws.close();
    };
  }, [mockMode, onFinish]);

  const sendMessage = useCallback(async (content: string) => {
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content,
      createdAt: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    // Mock mode - simulate response
    if (mockMode) {
      const mockResponse = await getMockResponse(content);
      
      // Simulate token streaming
      const words = mockResponse.split(' ');
      let currentText = '';
      
      for (const word of words) {
        await new Promise(resolve => setTimeout(resolve, 50));
        currentText += (currentText ? ' ' : '') + word;
        
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last && last.role === 'assistant') {
            return [
              ...prev.slice(0, -1),
              { ...last, content: currentText }
            ];
          } else {
            return [
              ...prev,
              {
                id: generateId(),
                role: 'assistant',
                content: currentText,
                createdAt: new Date(),
              }
            ];
          }
        });
      }
      
      setIsLoading(false);
      return;
    }

    // Real WebSocket mode
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      setError('WebSocket not connected. Please check your RAG system.');
      setIsLoading(false);
      return;
    }

    wsRef.current.send(JSON.stringify({
      type: 'message',
      content,
      history: messages.map((m) => ({ role: m.role, content: m.content })),
    }));
  }, [messages, mockMode]);

  const stop = useCallback(() => {
    if (!mockMode && wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: 'stop' }));
    }
    setIsLoading(false);
  }, [mockMode]);

  const reload = useCallback(() => {
    const lastUserMessage = [...messages].reverse().find(m => m.role === 'user');
    if (lastUserMessage) {
      sendMessage(lastUserMessage.content);
    }
  }, [messages, sendMessage]);

  return {
    messages,
    input,
    setInput,
    isLoading,
    error,
    connectionStatus,
    sendMessage,
    stop,
    reload,
  };
}
