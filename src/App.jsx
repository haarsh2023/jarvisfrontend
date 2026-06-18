import { useState } from 'react';

function App() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hello! I am JARVIS. How can I assist you today?' },
  ]);
  const [loading, setLoading] = useState(false);

  const send = async () => {
    const text = input.trim();
    if (!text) return;
    setMessages(prev => [...prev, { role: 'user', text }]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', text: data.reply ?? 'No response.' }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', text: 'Error: could not reach the server.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <div style={styles.root}>
      <header style={styles.header}>
        <span style={styles.logo}>J.A.R.V.I.S.</span>
      </header>
      <div style={styles.chat}>
        {messages.map((m, i) => (
          <div key={i} style={{ ...styles.bubble, ...(m.role === 'user' ? styles.userBubble : styles.aiBubble) }}>
            {m.text}
          </div>
        ))}
        {loading && <div style={{ ...styles.bubble, ...styles.aiBubble, opacity: 0.5 }}>Thinking…</div>}
      </div>
      <div style={styles.inputRow}>
        <input
          style={styles.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask JARVIS anything…"
        />
        <button style={styles.btn} onClick={send} disabled={loading}>
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  root: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    background: '#0a0a0f',
    color: '#e0e8ff',
    fontFamily: '"Segoe UI", system-ui, sans-serif',
  },
  header: {
    padding: '1rem 2rem',
    borderBottom: '1px solid #1e3a5f',
    background: 'rgba(0,20,60,0.8)',
  },
  logo: {
    fontSize: '1.4rem',
    fontWeight: 700,
    letterSpacing: '0.2em',
    color: '#4fc3f7',
    textShadow: '0 0 12px #4fc3f7aa',
  },
  chat: {
    flex: 1,
    overflowY: 'auto',
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  bubble: {
    maxWidth: '70%',
    padding: '0.75rem 1rem',
    borderRadius: '12px',
    lineHeight: 1.5,
    fontSize: '0.95rem',
  },
  aiBubble: {
    alignSelf: 'flex-start',
    background: '#0d2540',
    border: '1px solid #1e3a5f',
    color: '#b0d4f1',
  },
  userBubble: {
    alignSelf: 'flex-end',
    background: '#0e3a6e',
    border: '1px solid #1e5fa0',
    color: '#e0f0ff',
  },
  inputRow: {
    display: 'flex',
    gap: '0.5rem',
    padding: '1rem 1.5rem',
    borderTop: '1px solid #1e3a5f',
    background: 'rgba(0,20,60,0.8)',
  },
  input: {
    flex: 1,
    padding: '0.65rem 1rem',
    borderRadius: '8px',
    border: '1px solid #1e3a5f',
    background: '#0d2540',
    color: '#e0e8ff',
    fontSize: '0.95rem',
    outline: 'none',
  },
  btn: {
    padding: '0.65rem 1.4rem',
    borderRadius: '8px',
    border: 'none',
    background: '#1565c0',
    color: '#fff',
    fontWeight: 600,
    cursor: 'pointer',
    fontSize: '0.95rem',
  },
};

export default App;
