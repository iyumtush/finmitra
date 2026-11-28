import React, { useState, useRef, useEffect } from 'react';
import { aiApi } from '../../api/aiApi';
import { transactionApi } from '../../api/transactionApi';

// ─── Intelligent Context-Aware Conversation Subject Generator ───
export function generateConversationSubject(queryText) {
  if (!queryText || typeof queryText !== 'string') return 'New Conversation';
  const clean = queryText.replace(/[\n\r]+/g, ' ').trim();
  const lower = clean.toLowerCase();

  // 1. Uploaded Receipts / Invoices
  if (lower.includes('[uploaded receipt') || lower.includes('receipt:') || lower.includes('bill scan')) {
    return '🧾 Receipt Expense Scan';
  }

  // 2. Gold & Precious Metals
  if (lower.includes('gold') || lower.includes('sgb') || lower.includes('sovereign gold') || lower.includes('silver') || lower.includes('bullion')) {
    if (lower.includes('month') || lower.includes('gram') || lower.includes('buy') || lower.includes('invest') || lower.includes('worth')) {
      return '🪙 Monthly Gold Investment';
    }
    return '🪙 Gold & Bullion Strategy';
  }

  // 3. Sports / Cricket / Vaibhav Suryavanshi
  if (lower.includes('vaibhav') || lower.includes('suryawanshi') || lower.includes('suryavanshi')) {
    return '🏏 Vaibhav Suryavanshi Match';
  }
  if (lower.includes('cricket') || lower.includes('ipl') || lower.includes('score') || lower.includes('match') || lower.includes('runs') || lower.includes('wicket')) {
    return '🏏 Cricket & Sports Query';
  }

  // 4. Vehicle Loans & EMI
  if (lower.includes('car loan') || lower.includes('vehicle loan') || lower.includes('bike loan') || (lower.includes('car') && (lower.includes('loan') || lower.includes('emi') || lower.includes('afford')))) {
    return '🚗 Vehicle Loan & EMI Planning';
  }

  // 5. Home Loans & Real Estate
  if (lower.includes('home loan') || lower.includes('house loan') || lower.includes('mortgage') || lower.includes('property') || lower.includes('flat') || lower.includes('apartment')) {
    return '🏠 Home Loan & Property Analysis';
  }

  // 6. Personal, Education Loans & Debt Management
  if (lower.includes('personal loan') || lower.includes('education loan') || lower.includes('student loan')) {
    return '🎓 Loan & Financing Plan';
  }
  if (lower.includes('emi') || lower.includes('interest rate') || lower.includes('debt') || lower.includes('repayment')) {
    return '💳 EMI & Debt Strategy';
  }

  // 7. SIP & Mutual Funds
  if (lower.includes('sip') || lower.includes('systematic investment')) {
    return '📈 Monthly SIP Planning';
  }
  if (lower.includes('mutual fund') || lower.includes('index fund') || lower.includes('etf')) {
    return '📊 Mutual Funds Allocation';
  }

  // 8. Stocks, Shares & Trading
  if (lower.includes('stock') || lower.includes('share') || lower.includes('nifty') || lower.includes('sensex') || lower.includes('trading') || lower.includes('demat') || lower.includes('portfolio')) {
    return '💹 Stock Portfolio Review';
  }

  // 9. Crypto Assets
  if (lower.includes('crypto') || lower.includes('bitcoin') || lower.includes('ethereum') || lower.includes('btc') || lower.includes('eth')) {
    return '🪙 Crypto Asset Query';
  }

  // 10. Tax & Compliance
  if (lower.includes('tax') || lower.includes('itr') || lower.includes('80c') || lower.includes('new regime') || lower.includes('old regime') || lower.includes('deduction') || lower.includes('tds') || lower.includes('gst')) {
    return '📑 Tax Optimization Strategy';
  }

  // 11. Specific Expense Categories
  if (lower.includes('food') || lower.includes('dining') || lower.includes('swiggy') || lower.includes('zomato') || lower.includes('restaurant') || lower.includes('cafe')) {
    return '🍔 Food & Dining Budget';
  }
  if (lower.includes('travel') || lower.includes('commute') || lower.includes('fuel') || lower.includes('petrol') || lower.includes('diesel') || lower.includes('uber') || lower.includes('ola') || lower.includes('flight')) {
    return '✈️ Travel & Commute Spend';
  }
  if (lower.includes('shopping') || lower.includes('clothes') || lower.includes('amazon') || lower.includes('flipkart') || lower.includes('myntra')) {
    return '🛍️ Shopping & Lifestyle Spend';
  }
  if (lower.includes('groceries') || lower.includes('grocery') || lower.includes('supermarket') || lower.includes('blinkit') || lower.includes('zepto') || lower.includes('instamart')) {
    return '🛒 Grocery Spend Audit';
  }
  if (lower.includes('rent') || lower.includes('electricity') || lower.includes('utility') || lower.includes('water bill') || lower.includes('maintenance')) {
    return '💡 Utilities & Rent Budget';
  }
  if (lower.includes('entertainment') || lower.includes('movie') || lower.includes('cinema') || lower.includes('netflix') || lower.includes('prime')) {
    return '🎬 Entertainment Spending';
  }
  if (lower.includes('budget') || lower.includes('expense') || lower.includes('spend') || lower.includes('cost') || lower.includes('limit')) {
    return '📊 Monthly Expense Audit';
  }

  // 12. Savings & Emergency Fund
  if (lower.includes('emergency fund') || lower.includes('contingency') || lower.includes('buffer')) {
    return '🛡️ Emergency Fund Plan';
  }
  if (lower.includes('saving') || lower.includes('savings rate') || lower.includes('surplus') || lower.includes('save money')) {
    return '💰 Savings Optimization';
  }

  // 13. Retirement & Wealth
  if (lower.includes('retire') || lower.includes('pension') || lower.includes('nps') || lower.includes('epf') || lower.includes('ppf') || lower.includes('fire')) {
    return '🏖️ Retirement & Wealth Plan';
  }
  if (lower.includes('salary') || lower.includes('hike') || lower.includes('increment') || lower.includes('bonus') || lower.includes('ctc') || lower.includes('in-hand')) {
    return '💵 Salary & Income Allocation';
  }

  // 14. Smart Fallback: Strip conversational padding & capitalize key phrase
  let stripped = clean
    .replace(/^(can you|please|tell me|explain|what is|what are|how to|how much|how can i|i want to|should i|is it good to|help me with|give me)\s+/i, '')
    .replace(/[?!.]+$/g, '')
    .trim();

  if (stripped.length > 0) {
    const words = stripped.split(/\s+/).slice(0, 4);
    const capitalized = words.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
    return `💡 ${capitalized}${capitalized.length > 25 ? '...' : ''}`;
  }

  return clean.length > 26 ? clean.slice(0, 26) + '...' : clean;
}

export default function ChatBotWidget({ isFloating = false, onClose }) {
  // ─── Dual View State (Embedded Widget vs ChatGPT-Style Fullscreen) ───
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showHistoryDrawer, setShowHistoryDrawer] = useState(false);

  // ─── Initial Welcome Message ───
  const initialGreeting = {
    id: 'msg-welcome',
    sender: 'ai',
    text: "Hi! I'm FinMitra AI, your personal financial adviser. Ask me anything about your cash flow, investments (SIPs, Gold, Stocks), loan affordability, or upload a receipt to log an expense!",
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };

  // ─── Multi-Session Chat Management (Like ChatGPT) ───
  const [sessions, setSessions] = useState(() => {
    try {
      const saved = localStorage.getItem('finmitra_ai_chat_sessions');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Auto-upgrade existing session titles to clean context-aware subjects
          return parsed.map(s => {
            const firstUserMsg = (s.messages || []).find(m => m.sender === 'user');
            if (firstUserMsg && (!s.title || s.title === 'New Conversation' || s.title === 'Previous Chat' || s.title.endsWith('...'))) {
              return { ...s, title: generateConversationSubject(firstUserMsg.text) };
            }
            return s;
          });
        }
      }
      // Migrate legacy single-array history if present
      const legacy = localStorage.getItem('finmitra_ai_chat_history');
      if (legacy) {
        const legacyMsgs = JSON.parse(legacy);
        if (Array.isArray(legacyMsgs) && legacyMsgs.length > 0) {
          const firstUserMsg = legacyMsgs.find(m => m.sender === 'user');
          return [{
            id: 'session-legacy',
            title: firstUserMsg ? generateConversationSubject(firstUserMsg.text) : '💡 Financial Chat',
            createdAt: Date.now(),
            messages: legacyMsgs
          }];
        }
      }
    } catch (e) {
      console.error('Failed to parse sessions from localStorage:', e);
    }
    return [{
      id: `session-${Date.now()}`,
      title: 'New Conversation',
      createdAt: Date.now(),
      messages: [initialGreeting]
    }];
  });

  const [activeSessionId, setActiveSessionId] = useState(() => {
    const saved = localStorage.getItem('finmitra_ai_active_session_id');
    if (saved && sessions.some(s => s.id === saved)) return saved;
    return sessions[0]?.id || `session-${Date.now()}`;
  });

  // Automatically start a new chat whenever the user switches to this page or logs in,
  // moving the previous conversation into history if it contains user messages!
  useEffect(() => {
    try {
      const savedActiveId = localStorage.getItem('finmitra_ai_active_session_id');
      const current = sessions.find(s => s.id === (savedActiveId || activeSessionId));
      if (current && current.messages && current.messages.some(m => m.sender === 'user')) {
        const fresh = {
          id: `session-${Date.now()}`,
          title: 'New Conversation',
          createdAt: Date.now(),
          messages: [initialGreeting]
        };
        setSessions(prev => [fresh, ...prev]);
        setActiveSessionId(fresh.id);
      }
    } catch (e) {
      console.warn('Error starting fresh conversation on visit:', e);
    }
  }, []);

  // Current active session
  const activeSession = sessions.find(s => s.id === activeSessionId) || sessions[0] || {
    id: 'session-default',
    title: 'New Conversation',
    createdAt: Date.now(),
    messages: [initialGreeting]
  };

  const messages = activeSession.messages || [initialGreeting];
  const validHistorySessions = sessions.filter(s => s.messages && s.messages.some(m => m.sender === 'user'));

  // ─── Input, Loading, and Utilities State ───
  const [inputMsg, setInputMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [uploadPreview, setUploadPreview] = useState(null);

  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const recognitionRef = useRef(null);
  const textareaRef = useRef(null);

  // Sync sessions to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('finmitra_ai_chat_sessions', JSON.stringify(sessions));
      localStorage.setItem('finmitra_ai_active_session_id', activeSessionId);
    } catch (e) {
      console.error('Failed to sync sessions to localStorage:', e);
    }
  }, [sessions, activeSessionId]);

  // Auto-scroll on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Speech Recognition Setup (Web Speech API)
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-IN';

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript) {
          setInputMsg(prev => (prev ? `${prev} ${transcript}` : transcript));
        }
      };
      recognitionRef.current = recognition;
    }
  }, []);

  const toggleSpeechRecognition = () => {
    if (!recognitionRef.current) {
      alert('Voice dictation is not supported on this browser. Try Google Chrome or Microsoft Edge.');
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      try {
        recognitionRef.current.start();
      } catch (err) {
        console.warn('Speech recognition start error:', err);
      }
    }
  };

  // ─── Session Helpers ───
  const createNewSession = () => {
    const newSession = {
      id: `session-${Date.now()}`,
      title: 'New Conversation',
      createdAt: Date.now(),
      messages: [initialGreeting]
    };
    setSessions(prev => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setShowHistoryDrawer(false);
    if (window.innerWidth < 768) setIsSidebarOpen(false);
  };

  const switchSession = (id) => {
    setActiveSessionId(id);
    setShowHistoryDrawer(false);
    if (window.innerWidth < 768) setIsSidebarOpen(false);
  };

  const deleteSession = (id, e) => {
    e.stopPropagation();
    setSessions(prev => {
      const remaining = prev.filter(s => s.id !== id);
      if (remaining.length === 0) {
        const fresh = {
          id: `session-${Date.now()}`,
          title: 'New Conversation',
          createdAt: Date.now(),
          messages: [initialGreeting]
        };
        setActiveSessionId(fresh.id);
        return [fresh];
      }
      if (activeSessionId === id) {
        setActiveSessionId(remaining[0].id);
      }
      return remaining;
    });
  };

  const clearAllHistory = () => {
    if (!window.confirm('Are you sure you want to clear all chat conversations?')) return;
    localStorage.removeItem('finmitra_ai_chat_sessions');
    localStorage.removeItem('finmitra_ai_chat_history');
    const fresh = {
      id: `session-${Date.now()}`,
      title: 'New Conversation',
      createdAt: Date.now(),
      messages: [initialGreeting]
    };
    setSessions([fresh]);
    setActiveSessionId(fresh.id);
  };

  // ─── Append Message Helper with Title Auto-Naming ───
  const appendMessage = (msg, updateTitleFromPrompt = null) => {
    setSessions(prev => prev.map(s => {
      if (s.id !== activeSessionId) return s;
      let newTitle = s.title;
      if (updateTitleFromPrompt && (!s.title || s.title === 'New Conversation' || s.title === 'Previous Chat' || s.title.endsWith('...'))) {
        newTitle = generateConversationSubject(updateTitleFromPrompt);
      }
      return {
        ...s,
        title: newTitle,
        messages: [...s.messages, msg]
      };
    }));
  };

  // ─── Sending Message ───
  const handleSend = async (textToSend) => {
    const query = textToSend || inputMsg;
    if (!query.trim() || loading) return;

    const userMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: query.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    appendMessage(userMessage, query);
    if (!textToSend) setInputMsg('');
    setLoading(true);

    try {
      const response = await aiApi.sendMessage(query);
      const replyText = typeof response === 'string'
        ? response
        : (response?.reply || response?.response || response?.text || '');

      const aiMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: 'ai',
        text: replyText || "I've analyzed your financial context. Let me know if you need specific expense breakdowns or advice!",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      appendMessage(aiMessage);
    } catch (err) {
      const errorMsg = {
        id: `msg-err-${Date.now()}`,
        sender: 'ai',
        text: "I had trouble processing that financial request right now. Please check backend connectivity and try again.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      appendMessage(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // ─── Receipt OCR Upload & Auto-Transaction Logging ───
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const rawResult = reader.result;
      const base64String = rawResult.split(',')[1];
      const mimeType = file.type || 'image/jpeg';

      const userMsg = {
        id: `msg-rec-${Date.now()}`,
        sender: 'user',
        text: `[Uploaded Receipt: ${file.name}]`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      appendMessage(userMsg, `Receipt: ${file.name}`);
      setLoading(true);

      try {
        const parsedData = await aiApi.parseReceiptImage(base64String, mimeType);

        let aiMsg;
        if (parsedData && parsedData.amount > 0 && parsedData.category) {
          const merchantName = (parsedData.merchant && parsedData.merchant !== 'Unknown Merchant')
            ? parsedData.merchant
            : (parsedData.note || 'Receipt Expense');

          const txPayload = {
            amount: parseFloat(parsedData.amount),
            category: parsedData.category,
            note: merchantName,
            type: (parsedData.type || 'EXPENSE').toUpperCase(),
            date: parsedData.date || new Date().toISOString().split('T')[0]
          };

          // Save transaction to backend
          await transactionApi.createTransaction(txPayload);

          aiMsg = {
            id: `msg-rec-done-${Date.now()}`,
            sender: 'ai',
            text: `🧾 **Receipt Logged Successfully!**\n- **Establishment:** ${merchantName}\n- **Amount:** ₹${txPayload.amount.toLocaleString('en-IN')}\n- **Category:** ${txPayload.category}\n- **Date:** ${txPayload.date}\n\n*Transaction has been recorded to your financial ledger.*`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            transactionMeta: txPayload
          };
        } else {
          aiMsg = {
            id: `msg-rec-fail-${Date.now()}`,
            sender: 'ai',
            text: "I couldn't confidently parse all details from this receipt. Please ensure the store name and total price are visible and try again, or add it manually in Transactions.",
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
        }
        appendMessage(aiMsg);
      } catch (err) {
        const errObj = {
          id: `msg-rec-err-${Date.now()}`,
          sender: 'ai',
          text: "There was an issue processing your receipt with the AI service. Please verify that the backend is awake.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        appendMessage(errObj);
      } finally {
        setLoading(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsDataURL(file);
  };

  // ─── Export Transcript ───
  const exportConversation = (format = 'txt') => {
    let content = '';
    const safeTitle = (activeSession.title || 'finmitra_chat').replace(/[^a-z0-9]/gi, '_').toLowerCase();
    const filename = `${safeTitle}_${new Date().toISOString().slice(0, 10)}`;

    if (format === 'json') {
      content = JSON.stringify(activeSession, null, 2);
    } else {
      content = `=================================================\n`;
      content += `FinMitra AI Financial Advisory Session\n`;
      content += `Topic: ${activeSession.title}\n`;
      content += `Generated: ${new Date(activeSession.createdAt).toLocaleString()}\n`;
      content += `=================================================\n\n`;
      messages.forEach(m => {
        const speaker = m.sender === 'user' ? 'USER' : 'FINMITRA AI';
        content += `[${m.time}] ${speaker}:\n${m.text}\n\n`;
      });
    }

    const blob = new Blob([content], { type: format === 'json' ? 'application/json' : 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.${format}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const copyMessage = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  // ─── Quick Prompt Chips ───
  const quickChips = [
    { label: "💰 Savings Rate", prompt: "What is my current savings rate and net savings?" },
    { label: "🚗 35% Safe EMI", prompt: "Can I comfortably afford a car loan on my income?" },
    { label: "📊 Category Audit", prompt: "Which is my highest spending category this month?" },
    { label: "📈 10-Yr SIP Plan", prompt: "Suggest an optimal SIP investment strategy for my risk profile." }
  ];

  // ─── Lightweight Markdown Formatter ───
  const renderFormattedContent = (content) => {
    if (!content) return null;
    const lines = content.split('\n');

    return lines.map((line, lIdx) => {
      // Bold syntax regex
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      const formattedParts = parts.map((part, pIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={pIdx} className="font-semibold text-primary dark:text-secondary-fixed">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return part;
      });

      // Bullet lists
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        return (
          <div key={lIdx} className="flex items-start gap-2 my-1 pl-1">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0 mt-2"></span>
            <span className="leading-relaxed">{formattedParts}</span>
          </div>
        );
      }

      // Numbered lists
      const numMatch = line.trim().match(/^(\d+)\.\s+/);
      if (numMatch) {
        return (
          <div key={lIdx} className="flex items-start gap-2 my-1 pl-1">
            <span className="font-bold text-secondary shrink-0">{numMatch[1]}.</span>
            <span className="leading-relaxed">{line.replace(/^\d+\.\s*/, '')}</span>
          </div>
        );
      }

      return (
        <p key={lIdx} className={line.trim() ? "my-1 leading-relaxed" : "h-2"}>
          {formattedParts}
        </p>
      );
    });
  };

  // ─────────────────────────────────────────────────────────────
  // RENDER COMPONENT
  // ─────────────────────────────────────────────────────────────
  const containerClasses = isExpanded
    ? "fixed inset-0 z-[100] bg-surface flex overflow-hidden w-screen h-screen animate-fadeIn"
    : `flex flex-col bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm overflow-hidden h-[600px] ${
        isFloating ? 'fixed bottom-4 right-4 w-80 md:w-96 shadow-2xl z-50 animate-chatPop' : 'w-full'
      }`;

  return (
    <div className={containerClasses}>
      {/* ─────────────────────────────────────────────────────────────
          1. CHATGPT-STYLE SIDEBAR (Shown in Expanded View or Drawer)
      ───────────────────────────────────────────────────────────── */}
      {isExpanded && (
        <aside
          className={`${
            isSidebarOpen ? 'w-72 md:w-80' : 'w-0'
          } bg-surface-container border-r border-outline-variant flex flex-col transition-all duration-300 ease-in-out shrink-0 overflow-hidden relative z-20`}
        >
          {/* Sidebar Top: Logo + Brand + Collapse button */}
          <div className="p-4 border-b border-outline-variant flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg overflow-hidden border border-outline-variant bg-surface-container-high shrink-0 shadow-sm flex items-center justify-center">
                <img src="/logo.png" alt="FinMitra AI" className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="font-headline-sm font-bold text-primary tracking-tight">FinMitra AI</h3>
                <span className="text-[11px] font-medium text-secondary flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  Financial Advisor
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsSidebarOpen(false)}
              className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-lg transition-colors"
              title="Close Sidebar"
            >
              <span className="material-symbols-outlined text-[20px]">left_panel_close</span>
            </button>
          </div>

          {/* "+ New Chat" Button */}
          <div className="p-3 shrink-0">
            <button
              onClick={createNewSession}
              className="w-full flex items-center justify-between px-4 py-2.5 bg-surface-container-lowest border border-outline-variant hover:border-secondary hover:bg-surface-container-high text-primary rounded-xl font-label-md font-semibold transition-all shadow-sm group"
            >
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[20px] group-hover:rotate-90 transition-transform">add</span>
                New Conversation
              </span>
              <span className="text-[11px] text-on-surface-variant bg-surface-container px-2 py-0.5 rounded-md font-mono">Ctrl+N</span>
            </button>
          </div>

          {/* Session History List */}
          <div className="flex-1 overflow-y-auto px-2 py-2 space-y-1 scrollbar-thin">
            <div className="px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-on-surface-variant">
              Conversations ({sessions.length})
            </div>

            {sessions.map(s => {
              const isActive = s.id === activeSessionId;
              return (
                <div
                  key={s.id}
                  onClick={() => switchSession(s.id)}
                  className={`group relative flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer text-sm transition-all ${
                    isActive
                      ? 'bg-surface-container-highest text-primary font-semibold shadow-xs'
                      : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-8">
                    <span className={`material-symbols-outlined text-[18px] shrink-0 ${isActive ? 'text-secondary' : 'opacity-60'}`}>
                      chat_bubble_outline
                    </span>
                    <span className="truncate">{s.title || 'Untitled Chat'}</span>
                  </div>

                  {/* Delete Thread Button */}
                  <button
                    onClick={(e) => deleteSession(s.id, e)}
                    className="opacity-0 group-hover:opacity-100 hover:text-error p-1 rounded transition-opacity absolute right-2"
                    title="Delete Chat"
                  >
                    <span className="material-symbols-outlined text-[16px]">delete</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Sidebar Footer */}
          <div className="p-3 border-t border-outline-variant shrink-0 bg-surface-container-lowest/50 flex flex-col gap-2">
            <button
              onClick={clearAllHistory}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs text-on-surface-variant hover:text-error hover:bg-error-container/20 rounded-lg transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">delete_sweep</span>
              Clear All Chats
            </button>
            <div className="flex items-center justify-between px-1 text-[11px] text-on-surface-variant">
              <span>Telemetry: Active</span>
              <span className="text-secondary font-mono font-bold">100% Secure</span>
            </div>
          </div>
        </aside>
      )}

      {/* ─────────────────────────────────────────────────────────────
          2. MAIN CHAT AREA (Embedded or Full-Screen Canvas)
      ───────────────────────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col h-full bg-surface-container-lowest overflow-hidden relative">
        {/* Chat Header */}
        <header className="bg-surface-container/95 backdrop-blur-md px-3 sm:px-4 py-2.5 border-b border-outline-variant flex items-center justify-between shrink-0 z-10 gap-2">
          {/* Left: Brand, Topic & Realtime Indicator */}
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            {isExpanded && !isSidebarOpen && (
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-lg transition-colors shrink-0"
                title="Open Sidebar"
              >
                <span className="material-symbols-outlined text-[20px]">menu</span>
              </button>
            )}

            <div className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant/80 bg-surface-container-high shrink-0 shadow-xs flex items-center justify-center">
              <img src="/logo.png" alt="FinMitra AI" className="w-full h-full object-cover" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h4 className="font-bold text-primary text-sm sm:text-base truncate leading-tight" title={activeSession.title}>
                  {activeSession.title && activeSession.title !== 'New Conversation' ? activeSession.title : 'FinMitra AI Adviser'}
                </h4>
                {isExpanded && (
                  <span className="hidden md:inline-flex text-[10px] bg-secondary/10 text-secondary font-semibold px-2 py-0.5 rounded-full border border-secondary/20 shrink-0">
                    Agentic Telemetry
                  </span>
                )}
              </div>
              <p className="text-[11px] text-emerald-500 flex items-center gap-1 font-medium whitespace-nowrap leading-tight mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                <span className="truncate">Active AI Advisor</span>
              </p>
            </div>
          </div>

          {/* Right: Compact, Unclustered Action Icons */}
          <div className="flex items-center gap-1 shrink-0 text-on-surface-variant">
            {/* History Toggle Button */}
            <button
              className={`px-2 py-1.5 rounded-lg flex items-center gap-1 text-xs font-semibold transition-all cursor-pointer ${
                showHistoryDrawer || (isExpanded && isSidebarOpen)
                  ? 'bg-secondary/15 text-secondary border border-secondary/30'
                  : 'hover:bg-surface-container-high text-on-surface-variant hover:text-primary'
              }`}
              onClick={() => {
                if (isExpanded) {
                  setIsSidebarOpen(!isSidebarOpen);
                } else {
                  setShowHistoryDrawer(!showHistoryDrawer);
                }
              }}
              title="Chat History & Past Conversations"
            >
              <span className="material-symbols-outlined text-[18px]">history</span>
              {isExpanded && <span className="hidden md:inline">History</span>}
              {validHistorySessions.length > 0 && (
                <span className="text-[10px] bg-secondary text-on-secondary px-1.5 py-0.2 rounded-full font-bold">
                  {validHistorySessions.length}
                </span>
              )}
            </button>

            {/* "+ New Chat" Button */}
            <button
              className="px-2 py-1.5 rounded-lg flex items-center gap-1 text-xs font-semibold hover:bg-surface-container-high text-primary hover:text-secondary border border-outline-variant/70 transition-all cursor-pointer"
              onClick={() => {
                createNewSession();
                setShowHistoryDrawer(false);
              }}
              title="Start New Conversation"
            >
              <span className="material-symbols-outlined text-[17px]">add</span>
              {isExpanded && <span className="hidden md:inline">New Chat</span>}
            </button>

            {/* Export conversation (Only in expanded mode to keep minimized view clean) */}
            {isExpanded && (
              <button
                className="p-1.5 rounded-lg hover:bg-surface-container-high hover:text-primary transition-colors cursor-pointer"
                onClick={() => exportConversation('txt')}
                title="Download Conversation (.txt)"
              >
                <span className="material-symbols-outlined text-[18px]">download</span>
              </button>
            )}

            {/* Clear current conversation */}
            <button
              className="p-1.5 rounded-lg hover:bg-surface-container-high hover:text-error transition-colors cursor-pointer"
              onClick={() => {
                if (window.confirm('Clear messages in this conversation?')) {
                  setSessions(prev => prev.map(s => s.id === activeSessionId ? { ...s, messages: [initialGreeting] } : s));
                }
              }}
              title="Clear Active Chat"
            >
              <span className="material-symbols-outlined text-[18px]">delete</span>
            </button>

            {/* EXPAND / MINIMIZE ICON */}
            <button
              className="p-1.5 rounded-lg hover:bg-surface-container-high text-secondary hover:text-primary transition-colors cursor-pointer"
              onClick={() => setIsExpanded(!isExpanded)}
              title={isExpanded ? "Minimize to Widget (Exit Fullscreen)" : "Expand to Fullscreen View"}
            >
              <span className="material-symbols-outlined text-[19px]">
                {isExpanded ? 'close_fullscreen' : 'open_in_full'}
              </span>
            </button>

            {/* Floating Close Button */}
            {isFloating && onClose && !isExpanded && (
              <button
                className="p-1.5 rounded-lg hover:bg-surface-container-high hover:text-error transition-colors cursor-pointer"
                onClick={onClose}
                title="Close Widget"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            )}
          </div>
        </header>

        {/* History Drawer Overlay for Embedded View */}
        {!isExpanded && showHistoryDrawer && (
          <div className="absolute inset-0 z-30 bg-surface-container/98 backdrop-blur-md flex flex-col p-4 animate-fadeIn">
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-3 border-b border-outline-variant">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[22px]">history</span>
                <h4 className="font-headline-sm text-sm font-bold text-primary">Chat History</h4>
                <span className="text-[11px] bg-surface-container-high px-2 py-0.5 rounded-full text-on-surface-variant font-medium">
                  {sessions.length} threads
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    createNewSession();
                    setShowHistoryDrawer(false);
                  }}
                  className="px-2.5 py-1 text-xs font-semibold bg-primary text-on-primary rounded-lg flex items-center gap-1 shadow-xs hover:bg-primary-container cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[15px]">add</span>
                  New
                </button>
                <button
                  onClick={() => setShowHistoryDrawer(false)}
                  className="p-1 text-on-surface-variant hover:text-primary rounded-lg hover:bg-surface-container-high cursor-pointer"
                  title="Close History"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>
            </div>

            {/* Drawer List */}
            <div className="flex-1 overflow-y-auto py-3 space-y-2 scrollbar-thin">
              {sessions.map(s => {
                const isActive = s.id === activeSessionId;
                const userMsgCount = (s.messages || []).filter(m => m.sender === 'user').length;
                const formattedTime = new Date(s.createdAt).toLocaleDateString([], {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                });

                return (
                  <div
                    key={s.id}
                    onClick={() => {
                      switchSession(s.id);
                      setShowHistoryDrawer(false);
                    }}
                    className={`group relative flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all border ${
                      isActive
                        ? 'bg-surface-container-highest border-secondary/50 text-primary shadow-xs'
                        : 'bg-surface-container-lowest border-outline-variant hover:border-secondary/40 hover:bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0 pr-8">
                      <span className={`material-symbols-outlined text-[20px] shrink-0 mt-0.5 ${isActive ? 'text-secondary' : 'opacity-60'}`}>
                        chat_bubble_outline
                      </span>
                      <div className="min-w-0">
                        <p className={`text-sm truncate font-medium ${isActive ? 'text-primary font-bold' : 'text-on-surface'}`}>
                          {s.title || 'Untitled Conversation'}
                        </p>
                        <div className="flex items-center gap-2 mt-1 text-[11px] text-on-surface-variant">
                          <span>{formattedTime}</span>
                          <span>•</span>
                          <span>{userMsgCount} {userMsgCount === 1 ? 'question' : 'questions'}</span>
                          {isActive && (
                            <span className="text-[10px] bg-secondary/15 text-secondary px-1.5 py-0.2 rounded font-semibold">
                              Active
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={(e) => deleteSession(s.id, e)}
                      className="opacity-0 group-hover:opacity-100 hover:text-error p-1.5 rounded-lg hover:bg-error-container/20 transition-all absolute right-2.5 cursor-pointer"
                      title="Delete Conversation"
                    >
                      <span className="material-symbols-outlined text-[17px]">delete</span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Drawer Footer */}
            <div className="pt-2 border-t border-outline-variant flex items-center justify-between">
              <button
                onClick={clearAllHistory}
                className="text-xs text-on-surface-variant hover:text-error flex items-center gap-1 py-1 px-2 rounded-lg hover:bg-error-container/10 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">delete_sweep</span>
                Clear All History
              </button>
              <span className="text-[11px] text-on-surface-variant">Click any chat to resume</span>
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            Messages Scroll Container (Centered ChatGPT Reader Width)
        ───────────────────────────────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto px-4 py-6 scrollbar-thin flex flex-col bg-surface/30">
          <div className={`${isExpanded ? 'max-w-3xl w-full mx-auto' : 'w-full'} flex-1 flex flex-col gap-5`}>
            {/* Empty State / Welcome Hero in Expanded Mode */}
            {messages.length === 1 && isExpanded && (
              <div className="py-8 text-center flex flex-col items-center">
                <div className="w-14 h-14 rounded-2xl bg-surface-container-high border border-outline-variant flex items-center justify-center shadow-sm mb-4">
                  <img src="/logo.png" alt="FinMitra AI" className="w-10 h-10 object-contain" />
                </div>
                <h2 className="font-headline-md font-bold text-primary mb-2">FinMitra Intelligent Wealth Adviser</h2>
                <p className="font-body-md text-on-surface-variant max-w-md mx-auto mb-8 text-sm">
                  Trained on your real database transactions, salary telemetry, and budget caps to provide mathematically accurate financial guidance.
                </p>

                {/* 4 Interactive Starter Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-xl text-left">
                  {quickChips.map((chip, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(chip.prompt)}
                      className="p-3.5 bg-surface-container-lowest border border-outline-variant hover:border-secondary hover:bg-surface-container-high rounded-xl transition-all shadow-xs group"
                    >
                      <div className="font-label-md font-semibold text-primary mb-1 group-hover:text-secondary flex items-center justify-between">
                        <span>{chip.label}</span>
                        <span className="material-symbols-outlined text-[16px] text-secondary opacity-0 group-hover:opacity-100 transition-opacity">
                          arrow_forward
                        </span>
                      </div>
                      <p className="font-body-sm text-on-surface-variant text-xs line-clamp-2">{chip.prompt}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Message List */}
            {messages.map((msg, idx) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id || idx}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} w-full group`}
                >
                  <div
                    className={`flex items-start gap-3 max-w-[90%] md:max-w-[85%] ${
                      isUser ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    {/* Avatar */}
                    <div
                      className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold shadow-xs ${
                        isUser
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container-high border border-outline-variant text-secondary'
                      }`}
                    >
                      {isUser ? (
                        <span className="material-symbols-outlined text-[16px]">person</span>
                      ) : (
                        <img src="/logo.png" alt="AI" className="w-5 h-5 object-contain" />
                      )}
                    </div>

                    {/* Bubble */}
                    <div className="flex flex-col">
                      <div
                        className={`p-4 rounded-2xl font-body-md shadow-xs text-sm ${
                          isUser
                            ? 'bg-primary text-on-primary rounded-tr-xs'
                            : 'bg-surface-container-lowest border border-outline-variant text-on-surface rounded-tl-xs shadow-sm'
                        }`}
                      >
                        {renderFormattedContent(msg.text)}

                        {/* Interactive Transaction Badge if receipt was parsed */}
                        {msg.transactionMeta && (
                          <div className="mt-3 p-3 bg-secondary/10 border border-secondary/20 rounded-xl flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2 text-secondary font-semibold">
                              <span className="material-symbols-outlined text-[18px]">verified</span>
                              <span>Saved to Live Transactions</span>
                            </div>
                            <span className="font-mono font-bold text-primary dark:text-white">
                              ₹{Number(msg.transactionMeta.amount).toLocaleString('en-IN')}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Bubble Action Bar (Time + Copy Button) */}
                      <div
                        className={`flex items-center gap-2 mt-1 px-1 text-[11px] text-on-surface-variant ${
                          isUser ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <span>{msg.time}</span>
                        {!isUser && (
                          <button
                            onClick={() => copyMessage(msg.text, idx)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-primary flex items-center gap-1 py-0.5 px-1 rounded hover:bg-surface-container-high"
                            title="Copy reply"
                          >
                            <span className="material-symbols-outlined text-[13px]">
                              {copiedIdx === idx ? 'done' : 'content_copy'}
                            </span>
                            <span>{copiedIdx === idx ? 'Copied' : 'Copy'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Loading Indicator */}
            {loading && (
              <div className="flex items-start gap-3 max-w-[85%]">
                <div className="w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center text-xs font-bold shadow-xs">
                  <img src="/logo.png" alt="AI" className="w-5 h-5 object-contain" />
                </div>
                <div className="p-4 rounded-2xl rounded-tl-xs bg-surface-container-lowest border border-outline-variant shadow-sm flex items-center gap-2 text-sm text-secondary font-medium">
                  <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                  <span>Synthesizing financial telemetry & calculations...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            Bottom Input Section (Floating Capsule)
        ───────────────────────────────────────────────────────────── */}
        <div className="p-3 bg-surface-container-lowest/80 backdrop-blur-md border-t border-outline-variant shrink-0">
          <div className={`${isExpanded ? 'max-w-3xl w-full mx-auto' : 'w-full'}`}>
            {/* Quick Chips Row */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {quickChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(chip.prompt)}
                  disabled={loading}
                  className="whitespace-nowrap px-3 py-1 bg-surface-container border border-outline-variant rounded-full text-xs font-medium text-primary hover:border-secondary hover:bg-surface-container-high transition-all shrink-0"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* Input Capsule */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="bg-surface-container-low border border-outline-variant focus-within:border-secondary focus-within:ring-2 focus-within:ring-secondary/20 rounded-2xl p-1.5 pl-3 flex items-center gap-2 shadow-sm transition-all"
            >
              {/* Receipt File Upload */}
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                className="hidden"
                onChange={handleFileUpload}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={loading}
                className="p-2 text-on-surface-variant hover:text-secondary hover:bg-surface-container rounded-xl transition-colors shrink-0"
                title="Upload Receipt (OCR)"
              >
                <span className="material-symbols-outlined text-[20px]">attach_file</span>
              </button>

              {/* Voice Input (Speech Recognition) */}
              <button
                type="button"
                onClick={toggleSpeechRecognition}
                disabled={loading}
                className={`p-2 rounded-xl transition-colors shrink-0 ${
                  isListening
                    ? 'text-error bg-error-container animate-pulse'
                    : 'text-on-surface-variant hover:text-secondary hover:bg-surface-container'
                }`}
                title={isListening ? "Listening... Click to stop" : "Voice dictation"}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {isListening ? 'mic' : 'mic_none'}
                </span>
              </button>

              {/* Text Input */}
              <input
                ref={textareaRef}
                type="text"
                placeholder={
                  isListening
                    ? "Listening... Speak your financial question now"
                    : isExpanded
                    ? "Ask FinMitra AI about savings, loans, EMIs, SIPs, or budgets..."
                    : "Ask FinMitra AI..."
                }
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                disabled={loading}
                className="flex-1 bg-transparent border-none text-on-surface placeholder:text-on-surface-variant/60 font-body-md text-sm focus:outline-none"
              />

              {/* Send Button */}
              <button
                type="submit"
                disabled={loading || !inputMsg.trim()}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-primary text-on-primary hover:bg-primary-container disabled:opacity-40 transition-all shrink-0 shadow-xs"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {loading ? 'progress_activity' : 'arrow_upward'}
                </span>
              </button>
            </form>

            {/* Disclaimer Footer */}
            <p className="text-[10px] text-center text-on-surface-variant/70 mt-1.5 font-sans">
              FinMitra synthesizes live telemetry from your database records. Verify official terms for loans and taxes.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
