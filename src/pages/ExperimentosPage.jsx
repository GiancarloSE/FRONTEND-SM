import { useState } from 'react';
import Topbar from '../components/common/Topbar';
import { experimentos as dataInicial } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { Plus, X } from 'lucide-react';

const E = {
  activo:     { color: '#4ADE80', bg: 'rgba(26,122,74,0.15)',  label: '● Activo' },
  completado: { color: '#60A5FA', bg: 'rgba(59,130,246,0.12)', label: '✓ Completado' },
  pendiente:  { color: '#FDE68A', bg: 'rgba(234,179,8,0.12)',  label: '⏸ Pendiente' },
};

export default function ExperimentosPage() {
  const { user } = useAuth();
  const [lista, setLista] = useState(dataInicial);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ titulo: '', hipotesis: '', cultivo: '', duracion: '' });
  const puedeCrear = ['docente','admin'].includes(user?.rol);

  const crear = (e) => {
    e.preventDefault();
    setLista(prev => [{ id: prev.length+1, ...form, duracion: Number(form.duracion), variables: ['General'], progreso: 0, estado: 'pendiente', observaciones: 0 }, ...prev]);
    setForm({ titulo: '', hipotesis: '', cultivo: '', duracion: '' });
    setModal(false);
  };

  return (
    <div style={{ flex: 1 }}>
      <Topbar title="Módulo de Experimentos" subtitle="Crea, gestiona y documenta experimentos STEAM en tu huerto" />
      <div className="page-wrapper">

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 24 }}>
          {[
            { label: 'Activos',     count: lista.filter(e=>e.estado==='activo').length,     color: '#4ADE80', icon: '🔬' },
            { label: 'Completados', count: lista.filter(e=>e.estado==='completado').length,  color: '#60A5FA', icon: '✅' },
            { label: 'Pendientes',  count: lista.filter(e=>e.estado==='pendiente').length,   color: '#FDE68A', icon: '⏸' },
          ].map(s => (
            <div key={s.label} className="card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 28 }}>{s.icon}</span>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: s.color }}>{s.count}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {puedeCrear && (
          <div style={{ marginBottom: 20 }}>
            <button onClick={() => setModal(true)} className="btn btn-primary"><Plus size={16} /> Nuevo Experimento</button>
          </div>
        )}

        {/* Modal */}
        {modal && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--bg-border)', borderRadius: 'var(--radius-xl)', padding: 32, width: '100%', maxWidth: 460 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 800 }}>🔬 Nuevo Experimento</h2>
                <button onClick={() => setModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
              </div>
              <form onSubmit={crear} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div><label className="label">Título</label><input className="input" required placeholder="ej. Efecto del riego en lechugas" value={form.titulo} onChange={e=>setForm(f=>({...f,titulo:e.target.value}))} /></div>
                <div><label className="label">Hipótesis</label><textarea className="input" required rows={3} placeholder="Si... entonces..." value={form.hipotesis} onChange={e=>setForm(f=>({...f,hipotesis:e.target.value}))} style={{resize:'vertical'}} /></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div><label className="label">Cultivo</label><input className="input" required placeholder="ej. Lechuga" value={form.cultivo} onChange={e=>setForm(f=>({...f,cultivo:e.target.value}))} /></div>
                  <div><label className="label">Duración (días)</label><input className="input" type="number" required min={1} placeholder="30" value={form.duracion} onChange={e=>setForm(f=>({...f,duracion:e.target.value}))} /></div>
                </div>
                <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                  <button type="button" onClick={() => setModal(false)} className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }}>Cancelar</button>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Crear</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px,1fr))', gap: 16 }}>
          {lista.map(exp => {
            const cfg = E[exp.estado] || E.pendiente;
            return (
              <div key={exp.id} className="card" style={{ padding: '20px 22px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, color: cfg.color, background: cfg.bg, padding: '2px 10px', borderRadius: 20 }}>{cfg.label}</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{exp.duracion} días</span>
                </div>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 8, lineHeight: 1.4 }}>{exp.titulo}</h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 12 }}>{exp.hipotesis}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                  {exp.variables.map(v => <span key={v} className="badge badge-green" style={{ fontSize: '0.65rem' }}>{v}</span>)}
                  <span className="badge badge-blue" style={{ fontSize: '0.65rem' }}>🌱 {exp.cultivo}</span>
                </div>
                <div style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700 }}>Progreso</span>
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: cfg.color }}>{exp.progreso}%</span>
                  </div>
                  <div style={{ height: 5, background: 'var(--bg-border)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${exp.progreso}%`, background: `linear-gradient(90deg,${cfg.color}66,${cfg.color})`, borderRadius: 3 }} />
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>📝 {exp.observaciones} observaciones</span>
                  <button className="btn btn-outline" style={{ padding: '5px 12px', fontSize: '0.75rem' }}>Ver Detalles →</button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}