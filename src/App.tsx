import { useMemo, useState } from 'react'
import './App.css'

type Activity = {
  title: string
  detail: string
  time: string
  tone: 'purple' | 'green' | 'orange'
}

const activities: Activity[] = [
  { title: 'Weekly report generated', detail: 'Executive summary is ready to review', time: '12 min ago', tone: 'purple' },
  { title: 'Model evaluation completed', detail: 'Qwen 2.5 72B scored 94.2% accuracy', time: '38 min ago', tone: 'green' },
  { title: 'Spend alert resolved', detail: 'Inference usage is back within budget', time: '2 hours ago', tone: 'orange' },
]

function App() {
  const [activeTab, setActiveTab] = useState('Overview')
  const [range, setRange] = useState('Last 30 days')
  const [refreshed, setRefreshed] = useState(false)

  const rangeLabel = useMemo(() => (range === 'Last 7 days' ? 'May 25 - May 31, 2025' : 'May 1 - May 31, 2025'), [range])

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">✦</span><span>lumina</span></div>
        <nav className="main-nav" aria-label="Primary navigation">
          {['Overview', 'AI Insights', 'Reports', 'Data sources'].map((item) => (
            <button className={activeTab === item ? 'nav-item active' : 'nav-item'} key={item} onClick={() => setActiveTab(item)}>
              <span className="nav-icon">{item === 'Overview' ? '⌂' : item === 'AI Insights' ? '✧' : item === 'Reports' ? '▤' : '⊞'}</span>
              {item}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item"><span className="nav-icon">?</span>Help center</button>
          <div className="user-card"><div className="avatar">JD</div><div><strong>Jordan Davis</strong><span>Admin workspace</span></div><span className="more">···</span></div>
        </div>
      </aside>

      <main className="content">
        <header className="topbar">
          <div><p className="eyebrow">Workspace / {activeTab}</p><h1>{activeTab}</h1></div>
          <div className="top-actions"><button className="icon-button" aria-label="Search">⌕</button><button className="icon-button" aria-label="Notifications">♢<span className="notification-dot" /></button><div className="top-avatar">JD</div></div>
        </header>

        <section className="welcome-row">
          <div><h2>Good morning, Jordan <span className="wave">✦</span></h2><p>Here&apos;s what&apos;s happening across your AI workspace.</p></div>
          <div className="actions"><button className="secondary-button" onClick={() => setRefreshed(true)}>↻ {refreshed ? 'Updated' : 'Refresh data'}</button><button className="primary-button">＋ Create report</button></div>
        </section>

        <section className="metric-grid" aria-label="Key metrics">
          <MetricCard label="Total requests" value="2.84M" change="+18.6%" note="vs. previous period" icon="↗" tone="purple" />
          <MetricCard label="Avg. response time" value="1.24s" change="-12.4%" note="vs. previous period" icon="◷" tone="blue" />
          <MetricCard label="Success rate" value="98.7%" change="+2.1%" note="vs. previous period" icon="✓" tone="green" />
          <MetricCard label="Est. monthly cost" value="$4,280" change="+8.3%" note="vs. previous period" icon="$" tone="orange" />
        </section>

        <section className="dashboard-grid">
          <article className="panel usage-panel">
            <div className="panel-heading"><div><h3>Request volume</h3><p>Monitor your AI usage over time</p></div><select value={range} onChange={(event) => setRange(event.target.value)}><option>Last 30 days</option><option>Last 7 days</option></select></div>
            <div className="chart-summary"><strong>284,390</strong><span className="positive">↑ 18.6%</span><span>requests</span></div>
            <div className="chart" aria-label={`Request volume from ${rangeLabel}`} role="img">
              <div className="y-labels"><span>100k</span><span>75k</span><span>50k</span><span>25k</span><span>0</span></div>
              <div className="chart-area"><div className="grid-lines">{[1, 2, 3, 4].map((line) => <span key={line} />)}</div><svg viewBox="0 0 600 190" preserveAspectRatio="none"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#8b5cf6" stopOpacity=".25" /><stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" /></linearGradient></defs><path className="area" d="M0 150 L55 132 L110 142 L165 105 L220 120 L275 77 L330 90 L385 48 L440 62 L495 26 L550 42 L600 5 L600 190 L0 190Z" /><path className="line" d="M0 150 L55 132 L110 142 L165 105 L220 120 L275 77 L330 90 L385 48 L440 62 L495 26 L550 42 L600 5" /></svg><div className="x-labels"><span>May 1</span><span>May 8</span><span>May 15</span><span>May 22</span><span>May 31</span></div></div>
            </div>
          </article>
          <article className="panel models-panel"><div className="panel-heading"><div><h3>Model performance</h3><p>Quality across your active models</p></div><button className="text-button">View all →</button></div>{[['GPT-4o', '45%', '92.4%', 'purple'], ['Claude 3.5 Sonnet', '32%', '94.1%', 'blue'], ['Gemini 1.5 Pro', '23%', '89.8%', 'orange']].map(([name, usage, score, tone]) => <div className="model-row" key={name}><div className={`model-icon ${tone}`}>{name.charAt(0)}</div><div className="model-info"><strong>{name}</strong><span>{usage} of total usage</span><div className="progress"><span className={tone} style={{ width: usage }} /></div></div><div className="score"><strong>{score}</strong><span>accuracy</span></div></div>)}</article>
        </section>

        <section className="panel activity-panel"><div className="panel-heading"><div><h3>Recent activity</h3><p>Stay up to date with your workspace</p></div><button className="text-button">View activity →</button></div><div className="activity-list">{activities.map((activity) => <div className="activity-row" key={activity.title}><span className={`activity-icon ${activity.tone}`}>{activity.tone === 'green' ? '✓' : activity.tone === 'orange' ? '!' : '✦'}</span><div><strong>{activity.title}</strong><span>{activity.detail}</span></div><time>{activity.time}</time></div>)}</div></section>
      </main>
    </div>
  )
}

function MetricCard({ label, value, change, note, icon, tone }: { label: string; value: string; change: string; note: string; icon: string; tone: string }) {
  return <article className="metric-card"><div className={`metric-icon ${tone}`}>{icon}</div><p>{label}</p><div className="metric-value">{value}</div><div className="metric-foot"><span className="positive">{change}</span><span>{note}</span></div></article>
}

export default App
