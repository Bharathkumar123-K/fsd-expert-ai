import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Loader2,
  Droplets,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatbotLabels = [
  "How's the water quality?",
  "Check for leaks",
  "Usage summary",
  "Latest alerts"
];

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', content: 'Hello! I am your HydroWatch AI Assistant. How can I help you monitor your water systems today?', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (text) => {
    const msgText = text || input;
    if (!msgText.trim()) return;

    const userMsg = { role: 'user', content: msgText, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      let response = "I'm analyzing the telemetry data now...";
      if (msgText.toLowerCase().includes('quality')) {
        response = "The current average pH across all sectors is 7.21, and turbidity is 2.4 NTU. Water quality is within optimal parameters.";
      } else if (msgText.toLowerCase().includes('leak')) {
        response = "I've detected a micro-leak anomaly in Basement Area 3 (Sector B3). It's recommended to inspect the main bypass valve.";
      } else if (msgText.toLowerCase().includes('usage')) {
        response = "Your facility has consumed 12,450 gallons today. This is 2.4% higher than yesterday at this time.";
      } else if (msgText.toLowerCase().includes('alert')) {
        response = "There is 1 active Critical alert for communication loss in the Irrigation Controller (SN-312-E).";
      } else {
        response = "I can help with real-time data, leak detection, or monthly summaries. Just ask!";
      }

      setMessages(prev => [...prev, { role: 'bot', content: response, timestamp: new Date() }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 ${
          isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
        } bg-primary text-white shadow-primary/40 group`}
      >
        <MessageSquare className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 border-2 border-white dark:border-slate-900 rounded-full animate-ping"></span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-6 right-6 z-50 w-[90vw] sm:w-[400px] h-[600px] max-h-[80vh] flex flex-col glass dark:bg-slate-900/90 rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] border border-white/20 dark:border-slate-800 overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 bg-primary text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                   <Bot className="w-6 h-6" />
                </div>
                <div>
                   <h3 className="font-black text-sm uppercase tracking-widest leading-none">Hydro Assistant</h3>
                   <span className="text-[10px] font-bold text-white/70 flex items-center mt-1">
                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
                      AI Online
                   </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-4 font-sans"
            >
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: msg.role === 'bot' ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.role === 'bot' ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`flex flex-col max-w-[80%] ${msg.role === 'bot' ? 'items-start' : 'items-end'}`}>
                    <div className={`p-4 rounded-3xl text-sm font-medium leading-relaxed ${
                      msg.role === 'bot' 
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none ring-1 ring-slate-200 dark:ring-slate-700' 
                        : 'bg-primary text-white rounded-tr-none shadow-lg shadow-primary/20'
                    }`}>
                      {msg.content}
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 mt-1 px-1">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-3xl rounded-tl-none">
                     <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  </div>
                </div>
              )}
            </div>

            {/* Quick Suggestions */}
            {!isTyping && messages.length < 5 && (
              <div className="px-6 py-2 flex flex-wrap gap-2">
                 {ChatbotLabels.map((lbl) => (
                   <button 
                    key={lbl}
                    onClick={() => handleSend(lbl)}
                    className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-border rounded-full text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary hover:text-white transition-all outline-none"
                   >
                     {lbl}
                   </button>
                 ))}
              </div>
            )}

            {/* Footer Input */}
            <div className="p-6 bg-white/50 dark:bg-slate-900/50 border-t border-border">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="relative flex items-center"
              >
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask HydroWatch..."
                  className="w-full pl-6 pr-14 py-4 bg-white dark:bg-slate-800 border border-border rounded-full outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-sm font-medium"
                />
                <button 
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 p-3 bg-primary text-white rounded-full shadow-lg shadow-primary/20 hover:scale-110 active:scale-95 disabled:opacity-50 transition-all"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
