import React, { useEffect, useState } from 'react';
import { MessagesService } from '../services/messagesService';
import { Conversation, Message } from '../state/types';

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [active, setActive] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');

  useEffect(() => { (async () => setConversations(await MessagesService.conversations()))() }, []);
  useEffect(() => { (async () => active && setMessages(await MessagesService.list(active.id)))() }, [active]);

  return (
    <div style={{ display: 'flex', gap: 16 }}>
      <aside style={{ width: 240 }}>
        <h3>Conversations</h3>
        <ul>
          {conversations.map((c) => (
            <li key={c.id}><button onClick={() => setActive(c)}>Open {c.id}</button></li>
          ))}
        </ul>
      </aside>
      <section style={{ flex: 1 }}>
        <h3>Thread</h3>
        <div>
          {messages.map((m) => (
            <div key={m.id}>{m.body}</div>
          ))}
        </div>
        {active && (
          <div>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Message" />
            <button onClick={async () => { if (!active) return; await MessagesService.send(active.id, text); setText(''); setMessages(await MessagesService.list(active.id)); }}>Send</button>
          </div>
        )}
      </section>
    </div>
  );
}
