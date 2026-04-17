import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, Lightbulb, FlaskConical, Clock, BarChart3, Settings, LogOut, Users } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/dashboard',       icon: LayoutDashboard, label: 'Dashboard',          roles: ['estudiante','docente','admin'] },
  { to: '/recomendaciones', icon: Lightbulb,       label: 'Recomendaciones IA', roles: ['estudiante','docente','admin'] },
  { to: '/experimentos',    icon: FlaskConical,    label: 'Experimentos',        roles: ['estudiante','docente','admin'] },
  { to: '/linea-tiempo',    icon: Clock,           label: 'Línea de Tiempo',     roles: ['estudiante','docente','admin'] },
  { to: '/indicadores',     icon: BarChart3,       label: 'Indicadores STEAM',   roles: ['docente','admin'] },
  { to: '/admin/usuarios',  icon: Users,           label: 'Usuarios',            roles: ['admin'] },
  { to: '/admin/config',    icon: Settings,        label: 'Configuración',       roles: ['admin'] },
];

const ROLE_LABELS = {
  estudiante: { label: 'Estudiante', color: '#4ADE80' },
  docente:    { label: 'Docente',    color: '#60A5FA' },
  admin:      { label: 'Admin',      color: '#F59E0B' },
};

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/login'); };
  const items = NAV_ITEMS.filter(i => i.roles.includes(user?.rol));
  const roleInfo = ROLE_LABELS[user?.rol] || {};

  return (
    <aside style={{
      width: 'var(--sidebar-width)', background: 'var(--bg-surface)',
      borderRight: '1px solid var(--bg-border)', height: '100vh',
      position: 'fixed', left: 0, top: 0,
      display: 'flex', flexDirection: 'column', zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ padding: '24px 20px', borderBottom: '1px solid var(--bg-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 38, height: 38,
            background: 'linear-gradient(135deg, var(--green-primary), var(--green-glow))',
            borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
          }}>🌱</div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-primary)' }}>HuertoSmart</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Sistema de Monitoreo</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 12px', overflowY: 'auto' }}>
        {items.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '10px 12px', borderRadius: 'var(--radius-sm)', marginBottom: 4,
            textDecoration: 'none', fontWeight: isActive ? 700 : 600, fontSize: '0.875rem',
            color: isActive ? 'var(--green-accent)' : 'var(--text-secondary)',
            background: isActive ? 'rgba(26,122,74,0.15)' : 'transparent',
            borderLeft: isActive ? '3px solid var(--green-accent)' : '3px solid transparent',
            transition: 'var(--transition)',
          })}>
            <Icon size={18} />{label}
          </NavLink>
        ))}
      </nav>

      {/* Usuario */}
      <div style={{ padding: '16px', borderTop: '1px solid var(--bg-border)' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
          background: 'var(--bg-card)', borderRadius: 'var(--radius-sm)', marginBottom: 8,
        }}>
          <div style={{
            width: 36, height: 36, background: 'rgba(26,122,74,0.2)', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
          }}>{user?.avatar}</div>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.nombre}</div>
            <div style={{ fontSize: '0.68rem', fontWeight: 700, color: roleInfo.color, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{roleInfo.label}</div>
          </div>
        </div>
        <button onClick={handleLogout} className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center' }}>
          <LogOut size={15} /> Cerrar Sesión
        </button>
      </div>
    </aside>
  );
}