'use client';

import { useState } from 'react';

export default function Home() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');

  async function sendMessage() {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();
    setResponse(data.reply || JSON.stringify(data));
    setMessage('');
  }

  return (
    <main style={{ padding: 40 }}>
      <h1>AI Chat</h1>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message"
        style={{ width: '100%', padding: 8, marginTop: 20 }}
      />

      <button onClick={sendMessage} style={{ marginTop: 10 }}>
        Send
      </button>

      {response && (
        <div style={{ marginTop: 20 }}>
          <strong>Response:</strong>
          <p>{response}</p>
        </div>
      )}
    </main>
  );
}