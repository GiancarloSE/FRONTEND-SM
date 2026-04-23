import { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Topbar from '../components/common/Topbar';
import MetricCard from '../components/dashboard/MetricCard';
import { sensorActual, alertas, generarHistorial } from '../data/mockData';

const TT = {
  contentStyle: { background: '#fff', border: '1px solid #E2EBE4', borderRadius: 12, fontSize: '0.82rem', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' },
};

const ALERTA_CFG = {
  critico:     { emoji: '🚨', bg: '#FEF2F2', border: '#FECACA', color: '#991B1B' },
  advertencia: { emoji: '⚠️', bg: '#FEF3DC', border: '#FCD88A', color: '#92400E' },
  info:        { emoji: 'ℹ️', bg: '#EFF6FF', border: '#BFDBFE', color: '#1D4ED8' },
};

export default function DashboardPage() {
  const [sensor, setSensor] = useState(sensorActual);
  const [historico] = useState(generarHistorial(24));

  useEffect(() => {
    const t = setInterval(() => setSensor(prev => ({
      ...prev,
      humedad_suelo:     Math.max(20, Math.min(90, prev.humedad_suelo + (Math.random()-0.5)*3)),
      temperatura:       Math.max(15, Math.min(40, prev.temperatura + (Math.random()-0.5)*1.5)),
      luminosidad:       Math.max(100, Math.min(1200, prev.luminosidad + (Math.random()-0.5)*50)),
      humedad_ambiental: Math.max(30, Math.min(95, prev.humedad_ambiental + (Math.random()-0.5)*2)),
      ultima_actualizacion: new Date(),
    })), 10000);
    return () => clearInterval(t);
  }, []);

  const estadoH = sensor.humedad_suelo < 30 ? 'critico' : sensor.humedad_suelo < 50 ? 'advertencia' : 'adecuado';
  const estadoT = sensor.temperatura > 35 ? 'critico' : sensor.temperatura > 30 ? 'advertencia' : 'adecuado';

  return (
    <div style={{ flex: 1 }}>
      <Topbar title="¿Cómo está mi huerto?" subtitle="Datos en tiempo real de los sensores" emoji="🏠" />
      <div className="page-wrapper">

        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '6px 14px', background: 'var(--green-light)',
          border: '1.5px solid var(--green)', borderRadius: 20,
          fontSize: '0.8rem', fontWeight: 700, color: 'var(--green)', marginBottom: 20,
        }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)' }} />
          Actualizando cada 10 segundos · {sensor.ultima_actualizacion.toLocaleTimeString('es-PE')}
        </div>

        <div className="metrics-grid" style={{ marginBottom: 24 }}>
          <MetricCard icon="💧" label="Humedad del Suelo" value={Math.round(sensor.humedad_suelo)}     unit="%" color="green"  estado={estadoH} />
          <MetricCard icon="🌡️" label="Temperatura"       value={Math.round(sensor.temperatura)}        unit="°C" color="red"    estado={estadoT} />
          <MetricCard icon="☀️" label="Luz Solar"         value={Math.round(sensor.luminosidad)}        unit="lux" color="yellow" estado="adecuado" />
          <MetricCard icon="🌫️" label="Humedad del Aire"  value={Math.round(sensor.humedad_ambiental)} unit="%" color="blue"   estado="adecuado" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20, marginBottom: 20 }}>
          <div className="card">
            <h2 className="section-title">📈 Cómo han cambiado los valores hoy</h2>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={historico.slice(-12)}>
                <defs>
                  <linearGradient id="gH" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#2D9B5A" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2D9B5A" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="gT" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#EF4444" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                <XAxis dataKey="hora" tick={{ fill: '#9CB8A0', fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: '#9CB8A0', fontSize: 11 }} tickLine={false} axisLine={false} />
                <Tooltip {...TT} />
                <Area type="monotone" dataKey="humedad"     name="Humedad %"     stroke="#2D9B5A" strokeWidth={2.5} fill="url(#gH)" />
                <Area type="monotone" dataKey="temperatura" name="Temperatura °C" stroke="#EF4444" strokeWidth={2.5} fill="url(#gT)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <h2 className="section-title">🔔 Avisos importantes</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {alertas.map(a => {
                const cfg = ALERTA_CFG[a.tipo] || ALERTA_CFG.info;
                return (
                  <div key={a.id} style={{
                    padding: '12px 14px', background: cfg.bg,
                    border: `1.5px solid ${cfg.border}`,
                    borderRadius: 'var(--radius)', display: 'flex', gap: 10, alignItems: 'flex-start',
                  }}>
                    <span style={{ fontSize: 20, flexShrink: 0 }}>{cfg.emoji}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.82rem', color: cfg.color }}>{a.mensaje}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 2 }}>{a.tiempo}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div style={{
          padding: '18px 22px', background: 'var(--accent-light)',
          border: '2px solid #FCD88A', borderRadius: 'var(--radius-lg)',
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <span style={{ fontSize: 32, flexShrink: 0 }}>💡</span>
          <div>
            <div style={{ fontWeight: 800, color: '#92400E', marginBottom: 2 }}>Consejo del día</div>
            <div style={{ fontSize: '0.88rem', color: '#B45309' }}>
              Cuando la humedad del suelo baja del 25%, las plantas empiezan a sufrir. ¡Riega antes de que llegue a ese nivel!
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}