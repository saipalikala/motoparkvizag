import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { X, Send } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { products } from '../../data/mock.js';
import { formatPrice } from '../../lib/format.js';
import { askMotoBuddy } from '../../data/catalog.js';
import { hasApi } from '../../lib/api.js';
import MotoBuddyAvatar from './MotoBuddyAvatar.jsx';

const GREETING = {
  role: 'assistant',
  text: "I'm MotoBuddy. Ask me what you need and I'll pull from live stock — try 'something waterproof under ₹10k' or 'helmets with ISI'.",
};

// Simple rule-based stand-in for the real tool-calling agent while backend is offline.
function fakeReply(input) {
  const q = input.toLowerCase();
  const pick = (fn) => products.filter(fn).slice(0, 3);
  if (/rain|waterproof|wet/.test(q)) {
    const list = pick((p) => /rain|mesh|jacket/i.test(`${p.name} ${p.subtitle}`));
    return {
      text: `For the rain, here are 3 options we have in stock.`,
      products: list.length ? list : pick(() => true).slice(0, 2),
    };
  }
  if (/helmet|lid|head/.test(q)) {
    return { text: 'Our top helmets right now:', products: pick((p) => p.category === 'helmets') };
  }
  if (/luggage|bag|box|tank/.test(q)) {
    return { text: 'Carrying gear:', products: pick((p) => p.category === 'luggage') };
  }
  if (/\u20b9?\s*(\d{3,6})/.test(q)) {
    const max = parseInt(q.match(/\d{3,6}/)[0], 10);
    const list = pick((p) => p.price <= max);
    return {
      text: list.length ? `Under ${formatPrice(max)}:` : `Nothing under ${formatPrice(max)} right now — try raising the budget.`,
      products: list,
    };
  }
  return {
    text: "I can help with product search, stock, orders and fitment. The full assistant runs off a live DB — you're seeing a demo-mode stand-in because the backend is paused.",
    products: pick(() => true).slice(0, 2),
  };
}

export default function MotoBuddy() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [draft, setDraft] = useState('');
  const [thinking, setThinking] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, thinking]);

  const send = async () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [...m, { role: 'user', text }]);
    setDraft('');
    setThinking(true);

    // No API configured → local demo stand-in.
    if (!hasApi) {
      setTimeout(() => {
        setMessages((m) => [...m, { role: 'assistant', ...fakeReply(text) }]);
        setThinking(false);
      }, 500);
      return;
    }

    // Live tool-calling agent (POST /api/ai/chat), with graceful degradation.
    const res = await askMotoBuddy(text, sessionId);
    if (res.sessionId) setSessionId(res.sessionId);
    let reply;
    if (res.ok) {
      reply = { text: res.reply || "Here's what I found:", products: res.products };
    } else if (res.status === 503) {
      reply = { text: "MotoBuddy isn't switched on yet — the store's AI still needs its provider key. Browse the store meanwhile and I'll help once I'm live." };
    } else if (res.status === 429) {
      reply = { text: "I'm getting a lot of requests right now — give me a few seconds and try again." };
    } else {
      reply = { text: "I'm having trouble reaching my brain right now. Please try again in a moment, or browse the store directly." };
    }
    setMessages((m) => [...m, { role: 'assistant', ...reply }]);
    setThinking(false);
  };

  const onKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return createPortal(
    <>
      {/* Floating bubble */}
      <motion.button
        aria-label="Open MotoBuddy AI assistant"
        onClick={() => setOpen(true)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: open ? 0 : 1, opacity: open ? 0 : 1 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          bottom: 'var(--sp-6)',
          right: 'var(--sp-6)',
          zIndex: 70,
          width: 60,
          height: 60,
          borderRadius: '50%',
          background: 'radial-gradient(circle at 50% 35%, #1b212b, #0c1016)',
          border: '1px solid rgba(255, 75, 31, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 16px 36px rgba(255, 75, 31, 0.28), inset 0 1px 0 rgba(255,255,255,0.08)',
        }}
      >
        <MotoBuddyAvatar size={40} />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.aside
            className="mp-chat-drawer"
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              right: 'var(--sp-5)',
              bottom: 'var(--sp-5)',
              top: 'var(--sp-5)',
              width: 'min(420px, calc(100vw - var(--sp-5) * 2))',
              zIndex: 71,
              background: 'var(--bg-elev)',
              border: '1px solid var(--border-strong)',
              borderRadius: '4px',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: 'var(--sp-5)',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-3)' }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle at 50% 35%, #1b212b, #0c1016)',
                    border: '1px solid rgba(255, 75, 31, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MotoBuddyAvatar size={26} animated={false} />
                </div>
                <div>
                  <div style={{ fontWeight: 500, letterSpacing: 'var(--tr-heading)' }}>MotoBuddy</div>
                  <div className="micro" style={{ color: 'var(--fg-dim)' }}>{hasApi ? 'Grounded in live stock' : 'Demo mode'}</div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close" style={{ color: 'var(--fg-muted)' }}>
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: 'var(--sp-5)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--sp-4)',
              }}
            >
              {messages.map((m, i) => (
                <Message key={i} msg={m} />
              ))}
              {thinking && (
                <div style={{ color: 'var(--fg-dim)' }} className="caption">MotoBuddy is thinking…</div>
              )}
            </div>

            {/* Input */}
            <div
              style={{
                display: 'flex',
                gap: 'var(--sp-3)',
                padding: 'var(--sp-4)',
                borderTop: '1px solid var(--border)',
              }}
            >
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={onKey}
                placeholder="Ask MotoBuddy…"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--fg)',
                  padding: '10px var(--sp-4)',
                  borderRadius: '999px',
                  fontFamily: 'inherit',
                  fontSize: 'var(--fs-body)',
                  outline: 'none',
                }}
              />
              <button
                onClick={send}
                disabled={!draft.trim()}
                aria-label="Send"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: draft.trim() ? 'var(--accent)' : 'var(--border)',
                  color: 'var(--bg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background var(--dur-fast) var(--ease-out)',
                }}
              >
                <Send size={16} strokeWidth={1.5} />
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>,
    document.body,
  );
}

function Message({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <div style={{ display: 'grid', gap: 'var(--sp-3)', justifyItems: isUser ? 'end' : 'start' }}>
      <div
        style={{
          maxWidth: '85%',
          padding: 'var(--sp-3) var(--sp-4)',
          background: isUser ? 'var(--accent)' : 'var(--bg)',
          color: isUser ? 'var(--bg)' : 'var(--fg)',
          borderRadius: '12px',
          border: isUser ? 'none' : '1px solid var(--border)',
          fontSize: 'var(--fs-body)',
          lineHeight: 1.5,
        }}
      >
        {msg.text}
      </div>
      {msg.products?.length ? (
        <div style={{ display: 'grid', gap: 'var(--sp-2)', width: '100%' }}>
          {msg.products.map((p) => (
            <Link
              key={p.id}
              to={`/product/${p.id}`}
              style={{
                display: 'grid',
                gridTemplateColumns: '48px 1fr auto',
                gap: 'var(--sp-3)',
                alignItems: 'center',
                padding: 'var(--sp-3)',
                border: '1px solid var(--border)',
                borderRadius: '4px',
                background: 'var(--bg)',
                color: 'var(--fg)',
              }}
            >
              <div style={{ width: 48, height: 48, overflow: 'hidden', background: 'var(--bg-elev)' }}>
                <img src={p.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div className="micro" style={{ color: 'var(--fg-dim)' }}>{p.brand}</div>
                <div style={{ fontSize: 'var(--fs-body)', fontWeight: 500 }}>{p.name}</div>
              </div>
              <div style={{ fontWeight: 500 }}>{formatPrice(p.price)}</div>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
