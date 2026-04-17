import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff } from 'lucide-react';

const DEMO = [
  { username: 'estudiante1', password: '1234', rol: 'Estudiante', avatar: '🌱' },
  { username: 'docente1',    password: '1234', rol: 'Docente',    avatar: '🌿' },
  { username: 'admin',       password: '1234', rol: 'Admin',      avatar: '🌳' },
];

export default function LoginPage() {
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await login(form.username, form.password);
    if (res.ok) navigate('/dashboard');
  };

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--bg-base)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Fondo decorativo */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse 60% 40% at 20% 80%, rgba(26,122,74,0.12) 0%, transparent 60%),
                     radial-gradient(ellipse 40% 50% at 80% 20%, rgba(22,163,74,0.08) 0%, transparent 60%)`,
      }} />
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `linear-gradient(rgba(26,122,74,0.04) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(26,122,74,0.04) 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }} />

      {/* Card */}
      <div style={{
        width: '100%', maxWidth: 420, background: 'var(--bg-card)',
        border: '1px solid var(--bg-border)', borderRadius: 'var(--radius-xl)',
        padding: '40px 36px', boxShadow: '0 24px 60px rgba(0,0,0,0.5)', position: 'relative', zIndex: 1,
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 64, height: 64,
            background: 'linear-gradient(135deg, var(--green-primary), var(--green-glow))',
            borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28, margin: '0 auto 16px', boxShadow: '0 8px 24px rgba(26,122,74,0.4)',
          }}>🌱</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>HuertoSmart</h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Sistema de Monitoreo Inteligente</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label className="label">Usuario</label>
            <input className="input" type="text" placeholder="Ingresa tu usuario" value={form.username}
              onChange={e => setForm(f => ({ ...f, username: e.target.value }))} required />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label className="label">Contraseña</label>
            <div style={{ position: 'relative' }}>
              <input className="input" type={showPass ? 'text' : 'password'} placeholder="Ingresa tu contraseña"
                value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                required style={{ paddingRight: 44 }} />
              <button type="button" onClick={() => setShowPass(s => !s)} style={{
                position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex',
              }}>
                {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {error && (
            <div style={{
              padding: '10px 14px', marginBottom: 16, background: 'var(--alert-red-bg)',
              border: '1px solid rgba(239,68,68,0.3)', borderRadius: 'var(--radius-sm)',
              fontSize: '0.82rem', color: '#FCA5A5',
            }}>⚠️ {error}</div>
          )}

          <button type="submit" className="btn btn-primary" disabled={loading}
            style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: '0.95rem' }}>
            {loading ? '⏳ Iniciando sesión...' : '→ Iniciar Sesión'}
          </button>
        </form>

        {/* Demo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
          <div className="divider" style={{ flex: 1, margin: 0 }} />
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>ROLES DISPONIBLES</span>
          <div className="divider" style={{ flex: 1, margin: 0 }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
          {DEMO.map(d => (
            <button key={d.username} onClick={() => setForm({ username: d.username, password: d.password })}
              style={{
                background: 'var(--bg-surface)', border: '1px solid var(--bg-border)',
                borderRadius: 'var(--radius-sm)', padding: '10px 8px', cursor: 'pointer', textAlign: 'center',
              }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>{d.avatar}</div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)' }}>{d.rol}</div>
            </button>
          ))}
        </div>
        <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          Proyecto educativo STEAM · Huertos Escolares Inteligentes
        </p>
      </div>
    </div>
  );
}