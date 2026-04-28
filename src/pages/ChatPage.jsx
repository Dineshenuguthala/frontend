import React, { useState, useRef, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ChatMessage from '../components/ChatMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { ArrowLeft, Send, Users, Plus, Trash2 } from 'lucide-react';
import { DOMAIN_LABELS, SUPPORT_DOMAINS } from '../utils/constants';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_BASE || "http://localhost:8000";

const ChatPage = () => {
  const { domain } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [isEscalating, setIsEscalating] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [connected, setConnected] = useState(true);
  const [typing, setTyping] = useState(false);

  const messagesEndRef = useRef(null);
  const domainTitle = DOMAIN_LABELS[domain] || 'Support Chat';

  // Load chat history from localStorage
  useEffect(() => {
    if (user) {
      const savedHistory = localStorage.getItem(`chatHistory_${user.id}`);
      if (savedHistory) setChatHistory(JSON.parse(savedHistory));
    }
  }, [user]);

  const saveChatHistory = (history) => {
    if (user) {
      localStorage.setItem(`chatHistory_${user.id}`, JSON.stringify(history));
      setChatHistory(history);
    }
  };

  const createNewChat = () => {
    const newChatId = Date.now().toString();
    const newChat = {
      id: newChatId,
      title: 'New Chat',
      domain,
      timestamp: new Date().toISOString(),
      messages: []
    };
    const updatedHistory = [newChat, ...chatHistory];
    saveChatHistory(updatedHistory);
    setCurrentChatId(newChatId);

    const welcomeMessage = {
      id: Date.now(),
      // FIX: was broken UTF-8 encoded emoji characters
      text: `Welcome to ${domainTitle}! How can I help you today?`,
      sender: 'bot',
      timestamp: new Date().toISOString()
    };
    setMessages([welcomeMessage]);
  };

  const loadChat = (chatId) => {
    const chat = chatHistory.find(c => c.id === chatId);
    if (chat) {
      setCurrentChatId(chatId);
      setMessages(chat.messages || []);
    }
  };

  const deleteChat = (chatId, e) => {
    e.stopPropagation();
    const updatedHistory = chatHistory.filter(c => c.id !== chatId);
    saveChatHistory(updatedHistory);
    if (currentChatId === chatId) {
      if (updatedHistory.length > 0) loadChat(updatedHistory[0].id);
      else createNewChat();
    }
  };

  const updateChatTitle = (chatId, firstMessage) => {
    const updatedHistory = chatHistory.map(chat => {
      if (chat.id === chatId && chat.title === 'New Chat') {
        return {
          ...chat,
          title: firstMessage.length > 30 ? firstMessage.substring(0, 30) + '...' : firstMessage
        };
      }
      return chat;
    });
    saveChatHistory(updatedHistory);
  };

  const saveCurrentChat = (currentMessages) => {
    if (currentChatId && currentMessages.length > 0) {
      setChatHistory(prev => {
        const updated = prev.map(chat => {
          if (chat.id === currentChatId) {
            return { ...chat, messages: currentMessages, timestamp: new Date().toISOString() };
          }
          return chat;
        });
        if (user) localStorage.setItem(`chatHistory_${user.id}`, JSON.stringify(updated));
        return updated;
      });
    }
  };

  useEffect(() => {
    if (user && chatHistory.length === 0) createNewChat();
    else if (user && chatHistory.length > 0 && !currentChatId) loadChat(chatHistory[0].id);
  }, [user]);

  useEffect(() => {
    if (currentChatId && messages.length > 0) saveCurrentChat(messages);
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendToBackend = async (text) => {
    if (!user) return;
    setTyping(true);

    const payload = {
      user_query: text,
      session_id: currentChatId || Date.now().toString(),
      customer_profile: {
        customer_id: user.id,
        previous_interactions: [],
        purchase_history: [],
        preference_settings: {},
        sentiment_history: [],
        active_case_id: currentChatId
      },
      conversation_history: messages.map(m => ({
        role: m.sender === 'user' ? 'customer' : 'bot',
        content: m.text,
        timestamp: m.timestamp
      })),
      domain: domain
    };

    try {
      const resp = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.access_token}`
        },
        body: JSON.stringify(payload)
      });

      if (!resp.ok) throw new Error("Backend error");
      const data = await resp.json();

      if (data.bot_response) {
        const botMessage = {
          id: Date.now() + 1,
          text: data.bot_response,
          sender: 'bot',
          timestamp: new Date().toISOString()
        };
        setMessages(prev => [...prev, botMessage]);
      }

      // FIX: backend returns case_status="escalated", not data.escalated boolean
      if (data.case_status === 'escalated') {
        setIsEscalating(true);
        const escalationMessage = {
          id: Date.now() + 2,
          // FIX: was broken UTF-8 encoded emoji "âš ï¸"
          text: "⚠️ Your request has been escalated to a human agent. Please wait...",
          sender: 'system',
          timestamp: new Date().toISOString()
        };
        setMessages(prev => [...prev, escalationMessage]);
      }

      setConnected(true);
    } catch (err) {
      console.error("Chat API failed:", err);
      setConnected(false);
      const errorMsg = {
        id: Date.now() + 3,
        text: "⚠️ Connection error. Please check that the backend is running.",
        sender: 'system',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setTyping(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: message.trim(),
      sender: 'user',
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, userMessage]);

    if (currentChatId && messages.filter(m => m.sender === 'user').length === 0) {
      updateChatTitle(currentChatId, message.trim());
    }

    setMessage('');
    await sendToBackend(userMessage.text);
  };

  const handleEscalation = () => {
    setIsEscalating(true);
    const escalationMessage = {
      id: Date.now(),
      text: "⚠️ Escalating your request to a human agent...",
      sender: 'system',
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, escalationMessage]);
  };

  if (domain === SUPPORT_DOMAINS.ADMIN && user?.role !== 'admin') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <h2 className="text-xl font-semibold text-red-800 mb-2">Access Denied</h2>
          <p className="text-red-600 mb-4">You don't have permission to access this page.</p>
          <Link to="/dashboard" className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  if (domain === SUPPORT_DOMAINS.ADMIN && user?.role === 'admin') {
    navigate('/admin'); return null;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-80 bg-gray-900 text-white flex flex-col">
        <div className="p-4 border-b border-gray-700 flex justify-between">
          <Link to="/dashboard" className="flex items-center text-gray-300 hover:text-white">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back
          </Link>
          <button onClick={createNewChat} className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 rounded-lg px-4 py-2">
            <Plus className="h-4 w-4" /> <span>New Chat</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          {chatHistory.map(chat => (
            <div
              key={chat.id}
              onClick={() => loadChat(chat.id)}
              className={`group flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${currentChatId === chat.id ? 'bg-gray-700' : 'hover:bg-gray-800'}`}
            >
              <span className="truncate flex-1 mr-2">{chat.title}</span>
              <Trash2
                onClick={(e) => deleteChat(chat.id, e)}
                className="h-4 w-4 text-gray-400 group-hover:text-red-500 flex-shrink-0"
              />
            </div>
          ))}
        </div>

        {/* Connection status indicator */}
        <div className={`p-3 text-xs text-center ${connected ? 'text-green-400' : 'text-red-400'}`}>
          {connected ? '● Connected' : '● Disconnected'}
        </div>
      </div>

      {/* Main chat */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b border-gray-200 bg-white">
          <h1 className="text-lg font-semibold text-gray-800">{domainTitle}</h1>
          {!user && <p className="text-sm text-amber-600">⚠️ Log in to save your chat history</p>}
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map(msg => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {typing && <div className="text-gray-500 italic text-sm">Bot is typing...</div>}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200 flex items-center space-x-2 bg-white">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button type="submit" className="p-2 bg-blue-600 hover:bg-blue-700 rounded-md text-white">
            <Send className="h-4 w-4" />
          </button>
          <button type="button" onClick={handleEscalation} title="Escalate to human agent" className="p-2 bg-green-600 hover:bg-green-700 rounded-md text-white">
            <Users className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatPage;
