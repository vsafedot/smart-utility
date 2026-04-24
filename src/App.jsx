import { useState, useEffect } from 'react';
import {
  LayoutDashboard, Activity, AlertTriangle, FileText, Settings,
  Bell, Zap, TrendingUp, TrendingDown, Droplets, ShieldAlert,
  Brain, ChevronRight
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer
} from 'recharts';

/* ─── Mock Data ─── */
const consumptionData = [
  { month: 'Jan', actual: 390, forecast: 410 },
  { month: 'Feb', actual: 310, forecast: 325 },
  { month: 'Mar', actual: 540, forecast: 510 },
  { month: 'Apr', actual: 485, forecast: 490 },
  { month: 'May', actual: 520, forecast: 580 },
  { month: 'Jun', actual: null, forecast: 640 },
  { month: 'Jul', actual: null, forecast: 710 },
];

const anomalies = [
  { id: 1, severity: 'danger', title: 'Potential Water Leakage', desc: 'Continuous flow detected between 2–5 AM in Zone B.', time: '2h ago' },
  { id: 2, severity: 'warning', title: 'Meter Tampering Suspected', desc: 'Irregular voltage drop pattern at residential hub #14.', time: '5h ago' },
  { id: 3, severity: 'success', title: 'HVAC Optimization Applied', desc: 'Load balancing successful, saving 12% energy.', time: '1d ago' },
];

const xaiFactors = [
  { label: 'Base Consumption', value: '$85.00', type: 'neutral', dot: '#4f8aff' },
  { label: 'Peak Hour Surcharge', value: '+$12.50', type: 'positive', dot: '#f87171' },
  { label: 'Leakage Loss Estimate', value: '+$8.20', type: 'positive', dot: '#fbbf24' },
  { label: 'Off-Peak Credit', value: '-$15.00', type: 'negative', dot: '#34d399' },
];

/* ─── Chart Tooltip ─── */
const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#111633', border: '1px solid rgba(100,116,180,0.25)',
      borderRadius: 12, padding: '12px 16px', boxShadow: '0 8px 32px rgba(0,0,0,0.4)'
    }}>
      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6, color: '#eef0ff' }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ fontSize: 12, color: p.color, display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, display: 'inline-block' }} />
          {p.name}: <strong>{p.value ?? '—'}</strong>
        </div>
      ))}
    </div>
  );
};

/* ─── App ─── */
export default function App() {
  const [activeNav, setActiveNav] = useState('dashboard');
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const navItems = [
    { key: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { key: 'forecast', icon: Activity, label: 'Forecast & LSTM' },
    { key: 'anomalies', icon: ShieldAlert, label: 'Anomaly Detection', badge: '2' },
    { key: 'billing', icon: FileText, label: 'XAI Billing' },
  ];

  return (
    <>
      <div className="app-bg" />
      <div className="app-shell">
        {/* ═══ SIDEBAR ═══ */}
        <aside className="sidebar">
          <div className="sidebar-brand">
            <div className="brand-icon"><Zap size={20} color="white" /></div>
            <div className="brand-text">
              <h1>SmartUtility</h1>
              <span>AI-Powered Platform</span>
            </div>
          </div>

          <div className="sidebar-section-label">Navigation</div>
          {navItems.map(item => (
            <div
              key={item.key}
              className={`nav-link ${activeNav === item.key ? 'active' : ''}`}
              onClick={() => setActiveNav(item.key)}
            >
              <item.icon size={18} />
              {item.label}
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </div>
          ))}

          <div className="sidebar-section-label">System</div>
          <div className="nav-link">
            <Settings size={18} />
            Settings
          </div>

          <div className="sidebar-footer">
            <div className="avatar">SD</div>
            <div className="user-info">
              <strong>Siddharth</strong>
              <span>Admin Console</span>
            </div>
          </div>
        </aside>

        {/* ═══ MAIN ═══ */}
        <main className="main-content">
          {/* Header */}
          <div className={`page-header ${mounted ? 'fade-up delay-1' : ''}`}>
            <div>
              <h2>Dashboard Overview</h2>
              <p>Real-time AI insights for your utility grid</p>
            </div>
            <div className="header-actions">
              <button className="icon-btn">
                <Bell size={18} />
                <span className="notif-dot" />
              </button>
              <div className="avatar">SD</div>
            </div>
          </div>

          {/* Stats */}
          <div className="stats-row">
            <div className={`stat-card blue ${mounted ? 'fade-up delay-1' : ''}`}>
              <div className="stat-top">
                <span className="stat-label">Current Bill</span>
                <div className="stat-icon blue"><FileText size={18} /></div>
              </div>
              <div className="stat-value">$85<span className="unit">.00</span></div>
              <div className="stat-trend up">
                <TrendingUp size={14} /> 2.5% <span className="label">vs last month</span>
              </div>
            </div>

            <div className={`stat-card amber ${mounted ? 'fade-up delay-2' : ''}`}>
              <div className="stat-top">
                <span className="stat-label">Power Usage</span>
                <div className="stat-icon amber"><Zap size={18} /></div>
              </div>
              <div className="stat-value">450<span className="unit">kWh</span></div>
              <div className="stat-trend up">
                <Brain size={14} /> <span className="label">LSTM → 480 kWh</span>
              </div>
            </div>

            <div className={`stat-card cyan ${mounted ? 'fade-up delay-3' : ''}`}>
              <div className="stat-top">
                <span className="stat-label">Water Usage</span>
                <div className="stat-icon cyan"><Droplets size={18} /></div>
              </div>
              <div className="stat-value">1,200<span className="unit">Gal</span></div>
              <div className="stat-trend down">
                <TrendingDown size={14} /> 15% <span className="label">above avg</span>
              </div>
            </div>

            <div className={`stat-card red ${mounted ? 'fade-up delay-4' : ''}`}>
              <div className="stat-top">
                <span className="stat-label">Active Anomalies</span>
                <div className="stat-icon red"><AlertTriangle size={18} /></div>
              </div>
              <div className="stat-value">2<span className="unit">Detected</span></div>
              <div className="stat-trend down">
                <ShieldAlert size={14} /> <span className="label">Isolation Forest</span>
              </div>
            </div>
          </div>

          {/* Content Grid */}
          <div className="content-grid">
            {/* Chart */}
            <div className={`card ${mounted ? 'fade-up delay-5' : ''}`}>
              <div className="card-header">
                <span className="card-title"><Activity size={16} /> Consumption vs LSTM Forecast</span>
                <span className="card-badge live">● Live</span>
              </div>
              <div className="card-body">
                <div className="chart-wrapper">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={consumptionData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                      <defs>
                        <linearGradient id="gActual" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#4f8aff" stopOpacity={0.25} />
                          <stop offset="100%" stopColor="#4f8aff" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="gForecast" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.2} />
                          <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,180,0.08)" />
                      <XAxis dataKey="month" stroke="#4a5280" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis stroke="#4a5280" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip content={<ChartTooltip />} />
                      <Area type="monotone" dataKey="actual" stroke="#4f8aff" strokeWidth={2.5} fill="url(#gActual)" name="Actual" dot={{ r: 4, fill: '#4f8aff', strokeWidth: 0 }} />
                      <Area type="monotone" dataKey="forecast" stroke="#a78bfa" strokeWidth={2} strokeDasharray="6 4" fill="url(#gForecast)" name="LSTM Forecast" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="chart-legend">
                <div className="legend-item"><span className="legend-dot actual" /> Actual Consumption</div>
                <div className="legend-item"><span className="legend-dot forecast" /> LSTM Forecast</div>
              </div>
            </div>

            {/* Right Column */}
            <div className="right-column">
              {/* Anomalies */}
              <div className={`card ${mounted ? 'fade-up delay-5' : ''}`}>
                <div className="card-header">
                  <span className="card-title"><ShieldAlert size={16} /> Anomaly Alerts</span>
                  <span className="card-badge alert">IF / AE</span>
                </div>
                <div className="card-body">
                  <div className="anomaly-list">
                    {anomalies.map(a => (
                      <div key={a.id} className="anomaly-item">
                        <div className={`anomaly-indicator ${a.severity}`} />
                        <div className="anomaly-body">
                          <div className="anomaly-head">
                            <span className="anomaly-title">{a.title}</span>
                            <span className="anomaly-time">{a.time}</span>
                          </div>
                          <span className="anomaly-desc">{a.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* XAI Billing */}
              <div className={`card ${mounted ? 'fade-up delay-6' : ''}`}>
                <div className="card-header">
                  <span className="card-title"><Brain size={16} /> XAI Bill Breakdown</span>
                  <span className="card-badge ai">Explainable AI</span>
                </div>
                <div className="card-body">
                  <div className="xai-explainer">
                    💡 AI analyzed your usage patterns to transparently explain each billing component below.
                  </div>
                  <div className="xai-list">
                    {xaiFactors.map((f, i) => (
                      <div key={i} className="xai-row">
                        <span className="xai-row-label">
                          <span className="xai-dot" style={{ background: f.dot }} />
                          {f.label}
                        </span>
                        <span className={`xai-row-value ${f.type}`}>{f.value}</span>
                      </div>
                    ))}
                    <div className="xai-row total">
                      <span className="xai-row-label" style={{ fontWeight: 700, color: '#eef0ff' }}>Estimated Next Bill</span>
                      <span className="xai-row-value total-val">$90.70</span>
                    </div>
                  </div>
                  <button className="btn-gradient">
                    View Full Report <ChevronRight size={16} style={{ verticalAlign: 'middle', marginLeft: 4 }} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
