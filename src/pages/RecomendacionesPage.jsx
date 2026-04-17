import Topbar from '../components/common/Topbar';
import { recomendaciones, prediccionesML } from '../data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const P = {
  alta:  { color: '#EF4444', bg: 'rgba(239,68,68,0.1)',  border: 'rgba(239,68,68,0.3)',  label: '🔴 Alta' },
  media: { color: '#EAB308', bg: 'rgba(234,179,8,0.1)',  border: 'rgba(234,179,8,0.3)',  label: '🟡 Media' },
  baja:  { color: '#3B82F6', bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.3)', label: '🔵 Baja' },
};

export default function RecomendacionesPage() {
  return (
    <div style={{ flex: 1 }}>
      <Topbar title="Recomendaciones de IA" subtitle="Sugerencias inteligentes basadas en el análisis de datos de tu huerto" />
      <div className="page-wrapper">

        {/* Contadores */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 28 }}>
          {[
            { label: 'Alta Prioridad',  count: recomendaciones.filter(r=>r.prioridad==='alta').length,  color: '#EF4444', icon: '🔴' },
            { label: 'Media Prioridad', count: recomendaciones.filter(r=>r.prioridad==='media').length, color: '#EAB308', icon: '🟡' },
            { label: 'Baja Prioridad',  count: recomendaciones.filter(r=>r.prioridad==='baja').length,  color: '#3B82F6', icon: '🔵' },
          ].map(s => (
            <div key={s.label} className="card" style={{ padding: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: s.color }}>{s.count}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Lista */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 28 }}>
          {recomendaciones.map(r => {
            const cfg = P[r.prioridad];
            return (
              <div key={r.id} className="card" style={{ borderLeft: `4px solid ${cfg.color}`, padding: '20px 24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: 24 }}>{r.icono}</span>
                    <div>
                      <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>{r.accion}</h3>
                      <span style={{ fontSize: '0.7rem', fontWeight: 700, background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`, padding: '2px 8px', borderRadius: 20 }}>{cfg.label}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Variable</div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)' }}>{r.variable}</div>
                  </div>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 14 }}>{r.descripcion}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, whiteSpace: 'nowrap' }}>Confianza del modelo</span>
                  <div style={{ flex: 1, height: 5, background: 'var(--bg-border)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${r.confianza}%`, background: `linear-gradient(90deg, ${cfg.color}88, ${cfg.color})`, borderRadius: 3 }} />
                  </div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 800, color: cfg.color, minWidth: 36 }}>{r.confianza}%</span>
                  <button className="btn btn-outline" style={{ padding: '6px 14px', fontSize: '0.78rem' }}>Aplicar →</button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Predicciones ML */}
        <div className="card">
          <h2 className="section-title">📈 Predicción de Humedad — Random Forest</h2>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={prediccionesML}>
              <defs>
                <linearGradient id="gPred" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4ADE80" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#4ADE80" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="hora" tick={{ fill: '#5C8460', fontSize: 10 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#5C8460', fontSize: 10 }} tickLine={false} axisLine={false} domain={[40, 80]} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--bg-border)', borderRadius: 8, fontSize: '0.78rem' }} />
              <Area type="monotone" dataKey="humedad_predicha" name="Humedad predicha %" stroke="#4ADE80" strokeWidth={2.5} fill="url(#gPred)" />
            </AreaChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 16, marginTop: 12, padding: '10px 14px', background: 'rgba(26,122,74,0.08)', borderRadius: 'var(--radius-sm)', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            <span>🤖 Random Forest Regressor</span>
            <span>📊 Precisión: 83%</span>
            <span>⚡ MAE &lt; 5%</span>
          </div>
        </div>

      </div>
    </div>
  );
}