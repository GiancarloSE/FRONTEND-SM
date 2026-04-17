import { useState, useEffect } from 'react';
import { Bell, Wifi, WifiOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { alertas } from '../../data/mockData';

export default function Topbar({ title, subtitle }) {
  const { user } = useAuth();
  const [hora, setHora] = useState(new Date());
  const [conectado] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setHora(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const alertasCriticas = alertas.filter(a => a.tipo === 'critico').length;

  return (
    <header className="topbar">
      <div>
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px',
          background: 'rgba(26,122,74,0.1)', border: '1px solid rgba(26,122,74,0.3)',
          borderRadius: 20, fontSize: '0.75rem', fontWeight: 700, color: 'var(--green-accent)',
        }}>
          <Wifi size={13} /> IoT Conectado
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          {hora.toLocaleTimeString('es-PE')}
        </div>
        <button style={{
          position: 'relative', background: 'var(--bg-card)', border: '1px solid var(--bg-border)',
          borderRadius: 'var(--radius-sm)', padding: '7px', cursor: 'pointer',
          color: 'var(--text-secondary)', display: 'flex', alignItems: 'center',
        }}>
          <Bell size={17} />
          {alertasCriticas > 0 && (
            <span style={{
              position: 'absolute', top: -4, right: -4, width: 16, height: 16,
              background: 'var(--alert-red)', borderRadius: '50%',
              fontSize: '0.65rem', fontWeight: 900, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{alertasCriticas}</span>
          )}
        </button>
        <div style={{
          width: 34, height: 34, background: 'rgba(26,122,74,0.2)', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16, border: '1px solid var(--bg-border)',
        }}>{user?.avatar}</div>
      </div>
    </header>
  );
}