import { useState } from 'react'
import axios from 'axios'
import { Bot, Sparkles, Send, ShieldCheck, BrainCircuit, MessageCircle, ArrowUpRight, WalletCards, LoaderCircle } from 'lucide-react'

const API = 'http://127.0.0.1:8000/api'
const starter = [
  'How can I transfer money?',
  'How do I keep my account secure?',
  'What is a bank statement?',
  'What should I do about an unknown transaction?'
]

export default function App() {
  const [messages, setMessages] = useState([{ role: 'bot', text: 'Hello! I’m your AI Banking Assistant. Ask me about banking services, transactions, account security, or statements.', topic: 'Welcome' }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [summary, setSummary] = useState(null)
  const [error, setError] = useState('')

  async function ask(question = input) {
    const clean = question.trim()
    if (!clean || loading) return
    setMessages(prev => [...prev, { role: 'user', text: clean }])
    setInput('')
    setLoading(true)
    setError('')
    try {
      const { data } = await axios.post(`${API}/chat/`, { message: clean })
      setMessages(prev => [...prev, { role: 'bot', text: data.answer, topic: data.topic, matched: data.matched_question, confidence: data.confidence, source: data.source }])
    } catch {
      setError('Could not reach the AI backend. Make sure Django is running at 127.0.0.1:8000.')
      setMessages(prev => [...prev, { role: 'bot', text: 'I can’t connect to the server right now. Please start the backend and try again.' }])
    } finally { setLoading(false) }
  }

  async function loadSummary() {
    try {
      const { data } = await axios.get(`${API}/transactions/summary/`)
      setSummary(data)
    } catch { setError('Could not load summary. Please check that the Django backend is running.') }
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon"><BrainCircuit size={23}/></div><div><strong>FinMind AI</strong><small>Banking intelligence</small></div></div>
      <div className="side-label">WORKSPACE</div>
      <div className="nav active"><MessageCircle size={18}/> AI Assistant <span className="dot"/></div>
      <button className="nav" onClick={loadSummary}><WalletCards size={18}/> Transaction Insights <ArrowUpRight size={15}/></button>
      <div className="side-bottom"><ShieldCheck size={18}/><div><b>Demo environment</b><small>No real bank data connected</small></div></div>
    </aside>
    <main className="main">
      <header><div><span className="eyebrow">YOUR SMART FINANCE COMPANION</span><h1>AI Banking Assistant</h1><p>Ask questions. Get clear, knowledge-backed answers.</p></div><div className="status"><span/> AI engine online</div></header>
      <div className="content">
        <section className="welcome-card">
          <div className="welcome-art"><div className="orb"><BrainCircuit size={40}/></div><Sparkles className="spark" size={22}/></div>
          <div><span className="pill"><Sparkles size={13}/> RETRIEVAL AI</span><h2>Banking made <em>intelligent.</em></h2><p>Ask in natural language. FinMind finds the closest answer in its banking knowledge base using text similarity.</p></div>
        </section>
        <div className="feature-row"><div className="feature"><div className="ficon violet"><BrainCircuit size={19}/></div><div><b>Smart FAQ retrieval</b><small>TF-IDF + cosine similarity</small></div></div><div className="feature"><div className="ficon green"><ShieldCheck size={19}/></div><div><b>Safety first</b><small>Never share OTPs or PINs</small></div></div><div className="feature"><div className="ficon blue"><WalletCards size={19}/></div><div><b>Demo insights</b><small>Sample transaction data</small></div></div></div>
        <div className="chat-layout">
          <section className="chat-card">
            <div className="chat-head"><div className="bot-avatar"><Bot size={20}/></div><div><b>FinMind Assistant</b><small><span/> Ready to help</small></div><span className="secure"><ShieldCheck size={15}/> Knowledge based</span></div>
            <div className="messages">
              {messages.map((m, i) => <div className={`message ${m.role}`} key={i}><div className="bubble-avatar">{m.role === 'bot' ? <Bot size={16}/> : 'You'}</div><div className="bubble-wrap"><div className="bubble">{m.text}</div>{m.matched && <div className="match"><b>Matched FAQ:</b> {m.matched}<span>Similarity: {Math.round((m.confidence || 0) * 100)}%</span></div>}{m.topic && <div className="topic">{m.topic}</div>}</div></div>)}
              {loading && <div className="message bot"><div className="bubble-avatar"><Bot size={16}/></div><div className="bubble typing"><LoaderCircle size={16}/> Searching knowledge base…</div></div>}
            </div>
            <div className="suggestions"><small>TRY ASKING</small>{starter.map(s => <button key={s} onClick={() => ask(s)}>{s}<ArrowUpRight size={13}/></button>)}</div>
            <form className="composer" onSubmit={e => {e.preventDefault(); ask()}}><input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask a banking question…" maxLength={500}/><button disabled={!input.trim() || loading}><Send size={17}/> Send</button></form>
            {error && <div className="error">{error}</div>}
          </section>
          <aside className="right-panel"><div className="panel-title"><Sparkles size={17}/> AI capabilities</div><div className="capability"><div className="cap-icon"><BrainCircuit size={17}/></div><b>Semantic matching</b><p>Converts questions into weighted text vectors and compares them with FAQ questions.</p></div><div className="capability"><div className="cap-icon mint"><ShieldCheck size={17}/></div><b>Trusted knowledge</b><p>Responses are retrieved from the project's curated sample banking FAQ.</p></div><button className="summary-btn" onClick={loadSummary}><WalletCards size={17}/> Generate demo transaction insight</button>{summary && <div className="summary"><small>DEMO INSIGHT</small><b>₹{summary.net_activity.toLocaleString('en-IN')} net activity</b><p>{summary.insight}</p><span>{summary.transaction_count} sample transactions · not real account data</span></div>}<div className="disclaimer"> <ShieldCheck size={15}/> Educational prototype only. It does not provide financial advice or access real accounts.</div></aside>
        </div>
        <footer>FinMind AI <span>Built with React · Django REST · scikit-learn</span></footer>
      </div>
    </main>
  </div>
}
