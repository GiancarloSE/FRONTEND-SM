import { useState, useEffect } from 'react';
import { AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Topbar from '../components/common/Topbar';
import MetricCard from '../components/dashboard/MetricCard';
import { sensorActual, alertas, generarHistorial } from '../data/mockData';

const TT = {
  contentStyle: { background: 'var(--bg-card)', border: '1px solid var(--bg-border)', borderRadius: 8, fontSize: '0.8rem', color: 'var(--text-primary)' },
  labelStyle: { color: 'var(--text-muted)', fontWeight: 700 },
};

const ALERTA_CFG = {
  critico:     { color: '#EF4444', bg: '#1F0A0A' },
  advertencia: { color: '#EAB308', bg: '#1A1500' },
  info:        { color: '#3B82F6', bg: '#0A0F1F' },
};

export default function DashboardPage() {
  const [sensor, setSensor] = useState(sensorActual);
  const [historico] = useState(generarHistorial(24));
  const [filtro, setFiltro] = useState('24h');

  useEffect(() => {
    const t = setInterval(() => {
      setSensor(prev => ({
        ...prev,
        humedad_suelo:     Math.max(20, Math.min(90, prev.humedad_suelo + (Math.random()-0.5)*3)),
        temperatura:       Math.max(15, Math.min(40, prev.temperatura + (Math.random()-0.5)*1.5)),
        luminosidad:       Math.max(100, Math.min(1200, prev.luminosidad + (Math.random()-0.5)*50)),
        humedad_ambiental: Math.max(30, Math.min(95, prev.humedad_ambiental + (Math.random()-0.5)*2)),
        ultima_actualizacion: new Date(),
      }));
    }, 10000);
    return () => clearInterval(t);
  }, []);

  const horas = filtro === '6h' ? 6 : filtro === '12h' ? 12 : 24;
  const datos = historico.slice(-horas);

  const estadoH = sensor.humedad_suelo < 30 ? 'critico' : sensor.humedad_suelo < 50 ? 'advertencia' : 'adecuado';
  const estadoT = sensor.temperatura > 35 ? 'critico' : sensor.temperatura > 30 ? 'advertencia' : 'adecuado';

  return (
    <div style={{ flex: 1 }}>
      <Topbar title="Dashboard de Monitoreo" subtitle="Monitoreo en tiempo real de las condiciones del huerto" />
      <div className="page-wrapper">

        {/* Última actualización */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          <div className="pulse-dot" />
          Última actualización: {sensor.ultima_actualizacion.toLocaleTimeString('es-PE')}
          <span style={{ marginLeft: 8, padding: '2px 8px', background: 'rgba(26,122,74,0.15)', border: '1px solid rgba(26,122,74,0.3)', borderRadius: 20, fontSize: '0.7rem', color: 'var(--green-accent)', fontWeight: 700 }}>
            Live · cada 10s
          </span>
        </div>

        {/* Métricas */}
        <div className="metrics-grid" style={{ marginBottom: 24 }}>
          <MetricCard icon="💧" label="Humedad del Suelo"  value={Math.round(sensor.humedad_suelo)}     unit="%" delta="+2.5%" color="green"  estado={estadoH} />
          <MetricCard icon="🌡️" label="Temperatura"        value={Math.round(sensor.temperatura)}        unit="°C" delta="-4.2%" color="red"    estado={estadoT} />
          <MetricCard icon="☀️" label="Luminosidad"        value={Math.round(sensor.luminosidad)}        unit="lux" delta="+120 lux" color="yellow" estado="adecuado" />
          <MetricCard icon="🌫️" label="Humedad Ambiental"  value={Math.round(sensor.humedad_ambiental)} unit="%" delta="+8%" color="blue" estado="adecuado" />
        </div>

        {/* Gráfica + Alertas */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, marginBottom: 24 }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Histórico de Sensores</h2>
              <div style={{ display: 'flex', gap: 6 }}>
                {['6h','12h','24h'].map(f => (
                  <button key={f} onClick={() => setFiltro(f)} style={{
                    padding: '4px 12px', borderRadius: 20, border: '1px solid',
                    borderColor: filtro === f ? 'var(--green-primary)' : 'var(--bg-border)',
                    background:  filtro === f ? 'rgba(26,122,74,0.2)' : 'transparent',
                    color: filtro === f ? 'var(--green-accent)' : 'var(--text-muted)',
                    fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer',
                  }}>{f}</button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={230}>
              <AreaChart data={datos}>
                <defs>
                  <linearGradient id="gH" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#1A7A4A" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#1A7A4A" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="gT" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#EF4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="hora" tick={{ fill: '#5C8460', fontSize: 10 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: '#5C8460', fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip {...TT} />
                <Area type="monotone" dataKey="humedad"     name="Humedad %"    stroke="#4ADE80" strokeWidth={2} fill="url(#gH)" />
                <Area type="monotone" dataKey="temperatura" name="Temperatura °C" stroke="#F87171" strokeWidth={2} fill="url(#gT)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Alertas */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <h2 className="section-title" style={{ marginBottom: 0 }}>⚡ Alertas Activas</h2>
              <span className="badge badge-red">{alertas.length}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {alertas.map(a => {
                const cfg = ALERTA_CFG[a.tipo] || ALERTA_CFG.info;
                return (
                  <div key={a.id} style={{
                    padding: '12px 14px', background: cfg.bg,
                    border: `1px solid ${cfg.color}30`, borderLeft: `3px solid ${cfg.color}`,
                    borderRadius: 'var(--radius-sm)',
                  }}>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <span style={{ fontSize: 16 }}>{a.icono}</span>
                      <div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>{a.mensaje}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 2 }}>{a.variable} · {a.tiempo}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Luminosidad */}
        <div className="card">
          <h2 className="section-title">☀️ Luminosidad — Últimas {horas}h</h2>
          <ResponsiveContainer width="100%" height={150}>
            <LineChart data={datos}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="hora" tick={{ fill: '#5C8460', fontSize: 10 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#5C8460', fontSize: 10 }} tickLine={false} axisLine={false} />
              <Tooltip {...TT} />
              <Line type="monotone" dataKey="luz" name="Lux" stroke="#EAB308" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}