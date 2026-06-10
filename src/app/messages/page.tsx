'use client'
import { useState } from 'react'
import { Send, ArrowLeft } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import { CONVERSATIONS, MESSAGES } from '@/lib/data'
import { Message } from '@/types'
import clsx from 'clsx'

export default function MessagesPage() {
  const [activeId, setActiveId]    = useState<number | null>(null)
  const [messages, setMessages]    = useState<Record<number, Message[]>>(MESSAGES)
  const [draft, setDraft]          = useState('')
  const activeConv     = CONVERSATIONS.find(c => c.id === activeId)
  const activeMessages = activeId ? (messages[activeId] ?? []) : []
  const totalUnread    = CONVERSATIONS.reduce((a, c) => a + c.unreadCount, 0)

  const send = () => {
    if (!draft.trim() || !activeId) return
    const msg: Message = { id: Date.now(), conversationId: activeId, text: draft.trim(), timestamp: 'Just now', isSentByMe: true }
    setMessages(p => ({ ...p, [activeId]: [...(p[activeId] ?? []), msg] }))
    setDraft('')
  }

  return (
    <AppShell>
      <div className="flex page-enter" style={{ height: 'calc(100vh - 56px)', minHeight: '500px' }}>

        {/* Conversation list */}
        <div className={clsx('flex flex-col w-full md:w-72 flex-shrink-0', activeId ? 'hidden md:flex' : 'flex')}
          style={{ borderRight: '1px solid var(--surface-border)', background: 'rgba(8,8,6,0.97)' }}>
          <div className="px-4 py-4 flex items-center justify-between flex-shrink-0"
            style={{ borderBottom: '1px solid var(--surface-border)' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem', letterSpacing: '-0.02em', color: 'var(--ink-primary)' }}>
              Messages
            </h2>
            {totalUnread > 0 && (
              <span className="text-white text-xs rounded-full px-2 py-0.5 font-medium"
                style={{ background: 'linear-gradient(135deg,#F5A623,#E8920D)', fontSize: '10px', fontFamily: 'var(--font-mono)' }}>
                {totalUnread} new
              </span>
            )}
          </div>
          <div className="flex-1 overflow-y-auto">
            {CONVERSATIONS.map((conv, i) => (
              <button key={conv.id} onClick={() => setActiveId(conv.id)}
                className={clsx('w-full px-4 py-4 flex items-start gap-3 text-left transition-all hover:bg-white/2 stagger-item', activeId === conv.id && 'border-l-2')}
                style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', animationDelay: `${i * 55}ms`, ...(activeId === conv.id ? { borderLeftColor: 'var(--c-amber)', background: 'var(--c-amber-bg)' } : {}) }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm flex-shrink-0"
                  style={{ background: conv.otherPersonColor + '20', color: conv.otherPersonColor, border: `1px solid ${conv.otherPersonColor}25`, fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                  {conv.otherPersonInitials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-0.5">
                    <span className="text-sm font-bold truncate" style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
                      {conv.otherPersonName}
                    </span>
                    <span className="text-xs ml-2 flex-shrink-0" style={{ color: 'var(--ink-ghost)', fontFamily: 'var(--font-mono)' }}>
                      {conv.timestamp}
                    </span>
                  </div>
                  <p className="text-xs mb-1 font-medium truncate" style={{ color: 'var(--c-amber-bright)', fontFamily: 'var(--font-sans)' }}>{conv.jobTitle}</p>
                  <p className="text-xs truncate" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>{conv.lastMessage}</p>
                </div>
                {conv.unreadCount > 0 && (
                  <span className="w-5 h-5 text-white text-xs rounded-full flex items-center justify-center font-bold flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg,#F5A623,#E8920D)', fontSize: '10px', fontFamily: 'var(--font-mono)' }}>
                    {conv.unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat panel */}
        <div className={clsx('flex-1 flex flex-col', !activeId && 'hidden md:flex')}
          style={{ background: 'var(--canvas)' }}>
          {!activeConv ? (
            <div className="flex-1 flex items-center justify-center flex-col gap-3">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl"
                style={{ background: 'var(--c-violet-bg)', border: '1px solid rgba(124,58,237,0.15)' }}>💬</div>
              <p className="text-sm font-bold" style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
                Select a conversation
              </p>
              <p className="text-xs" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
                Choose from your messages on the left
              </p>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="flex items-center gap-3 px-4 py-3.5 flex-shrink-0"
                style={{ background: 'rgba(8,8,6,0.97)', borderBottom: '1px solid var(--surface-border)' }}>
                <button onClick={() => setActiveId(null)} className="md:hidden p-1.5 rounded-lg hover:bg-white/5 transition-colors">
                  <ArrowLeft size={17} style={{ color: 'var(--ink-muted)' }} />
                </button>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xs flex-shrink-0"
                  style={{ background: activeConv.otherPersonColor + '20', color: activeConv.otherPersonColor, border: `1px solid ${activeConv.otherPersonColor}25`, fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                  {activeConv.otherPersonInitials}
                </div>
                <div>
                  <p className="text-sm font-bold" style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
                    {activeConv.otherPersonName}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--c-amber-bright)', fontFamily: 'var(--font-sans)' }}>{activeConv.jobTitle}</p>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                {activeMessages.map((msg, i) => (
                  <div key={msg.id} className={clsx('flex bubble-in', msg.isSentByMe ? 'justify-end' : 'justify-start')}
                    style={{ animationDelay: `${i * 30}ms` }}>
                    <div className="max-w-xs md:max-w-sm px-4 py-2.5 text-sm leading-relaxed"
                      style={msg.isSentByMe
                        ? { background: 'linear-gradient(135deg,#F5A623,#E8920D)', color: '#fff', borderRadius: '18px 18px 4px 18px', boxShadow: '0 4px 16px rgba(245,166,35,0.3)', fontFamily: 'var(--font-sans)' }
                        : { background: '#161614', color: 'var(--ink-primary)', border: '1px solid var(--surface-border-hi)', borderRadius: '18px 18px 18px 4px', fontFamily: 'var(--font-sans)' }}>
                      <p>{msg.text}</p>
                      <p className="text-xs mt-1 opacity-50" style={{ fontFamily: 'var(--font-mono)' }}>{msg.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="flex items-end gap-3 px-4 py-3 flex-shrink-0"
                style={{ background: 'rgba(8,8,6,0.97)', borderTop: '1px solid var(--surface-border)' }}>
                <textarea value={draft} onChange={e => setDraft(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
                  placeholder="Type a message…" rows={1}
                  className="input flex-1 resize-none py-2.5 min-h-[44px] max-h-32" />
                <button onClick={send} disabled={!draft.trim()}
                  className="btn btn-primary w-11 h-11 rounded-xl flex-shrink-0 p-0 flex items-center justify-center"
                  style={!draft.trim() ? { opacity: 0.3 } : {}}>
                  <Send size={16} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </AppShell>
  )
}
