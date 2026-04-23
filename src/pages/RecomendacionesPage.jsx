import { useState } from 'react';
import Topbar from '../components/common/Topbar';
import { recomendaciones as dataInicial } from '../data/mockData';

const P_CFG = {
  alta:  { emoji: '🚨', label: 'Urgente',    bg: '#FEF2F2', border: '#FECACA', color: '#991B1B', btn: '#EF4444' },
  media: { emoji: '⚠️', label: 'Importante', bg: '#FEF3DC', border: '#FCD88A', color: '#92400E', btn: '#F5A623' },
  baja:  { emoji: '💡', label: 'Sugerencia', bg: '#EFF6FF', border: '#BFDBFE', color: '#1D4ED8', btn: '#3B82F6' },
};

export default function RecomendacionesPage() {
  const [lista, setLista] = useState(dataInicial.map(r => ({ ...r, aplicada: false })));

  const aplicar = (id) => {
    setLista(prev => prev.map(r => r.id === id ? { ...r, aplicada: true } : r));
  };

  return (
    <div style={{ flex: 1 }}>
      <Topbar title="Consejos de la IA 🤖" subtitle="Lo que el sistema recomienda para tu huerto" emoji="🤖" />
      <div className="page-wrapper">

        {/* Intro */}
        <div style={{
          padding: '20px 24px', background: 'var(--green-light)',
          border: '2px solid var(--green)', borderRadius: 'var(--radius-lg)',
          display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28,
        }}>
          <span style={{ fontSize: 44 }}>🤖</span>
          <div>
            <div style={{ fontFamily: 'var(--font-title)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--green-dark)', marginBottom: 4 }}>
              ¡El sistema analizó tu huerto!
            </div>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-soft)' }}>
              {lista.filter(r => !r.aplicada).length} sugerencias pendientes ·{' '}
              {lista.filter(r => r.aplicada).length} aplicadas ✅
            </div>
          </div>
        </div>

        {/* Lista */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {lista.map((r, i) => {
            const cfg = P_CFG[r.prioridad];
            return (
              <div key={r.id} className="animate-up" style={{
                animationDelay: `${i * 0.08}s`,
                padding: '22px 24px',
                background: r.aplicada ? '#F9FAFB' : cfg.bg,
                border: `2px solid ${r.aplicada ? '#E5E7EB' : cfg.border}`,
                borderRadius: 'var(--radius-lg)',
                display: 'flex', gap: 18, alignItems: 'flex-start',
                opacity: r.aplicada ? 0.7 : 1,
                transition: 'all 0.3s ease',
              }}>
                {/* Ícono + badge */}
                <div style={{ textAlign: 'center', flexShrink: 0 }}>
                  <div style={{ fontSize: 40, lineHeight: 1, marginBottom: 6 }}>
                    {r.aplicada ? '✅' : r.icono}
                  </div>
                  <div style={{
                    fontSize: '0.7rem', fontWeight: 800,
                    color: r.aplicada ? '#6B7280' : cfg.color,
                    background: '#fff', padding: '2px 8px', borderRadius: 20,
                    border: `1px solid ${r.aplicada ? '#E5E7EB' : cfg.border}`,
                  }}>
                    {r.aplicada ? '✓ Aplicado' : `${cfg.emoji} ${cfg.label}`}
                  </div>
                </div>

                {/* Contenido */}
                <div style={{ flex: 1 }}>
                  <h3 style={{
                    fontFamily: 'var(--font-title)', fontSize: '1.1rem', fontWeight: 700,
                    color: r.aplicada ? '#9CA3AF' : cfg.color, marginBottom: 6,
                    textDecoration: r.aplicada ? 'line-through' : 'none',
                  }}>
                    {r.accion}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-soft)', lineHeight: 1.6, marginBottom: 14 }}>
                    {r.descripcion}
                  </p>

                  {/* Barra de confianza */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                      🎯 Confianza:
                    </span>
                    <div style={{ flex: 1, height: 8, background: '#fff', borderRadius: 20, overflow: 'hidden', border: `1px solid ${r.aplicada ? '#E5E7EB' : cfg.border}` }}>
                      <div style={{ height: '100%', width: `${r.confianza}%`, background: r.aplicada ? '#9CA3AF' : cfg.btn, borderRadius: 20, transition: 'background 0.3s' }} />
                    </div>
                    <span style={{ fontWeight: 800, color: r.aplicada ? '#9CA3AF' : cfg.color, fontSize: '0.88rem' }}>
                      {r.confianza}%
                    </span>
                  </div>
                </div>

                {/* Botón aplicar */}
                <button
                  onClick={() => !r.aplicada && aplicar(r.id)}
                  disabled={r.aplicada}
                  style={{
                    flexShrink: 0, padding: '10px 18px',
                    background: r.aplicada ? '#E5E7EB' : cfg.btn,
                    color: r.aplicada ? '#9CA3AF' : '#fff',
                    border: 'none', borderRadius: 'var(--radius)',
                    fontWeight: 800, fontSize: '0.85rem',
                    cursor: r.aplicada ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    alignSelf: 'center', whiteSpace: 'nowrap',
                  }}
                >
                  {r.aplicada ? '✅ Listo' : '✓ Aplicar'}
                </button>
              </div>
            );
          })}
        </div>

        {/* Si todas aplicadas */}
        {lista.every(r => r.aplicada) && (
          <div style={{
            marginTop: 24, padding: '24px', textAlign: 'center',
            background: 'var(--green-light)', border: '2px solid var(--green)',
            borderRadius: 'var(--radius-lg)',
          }}>
            <div style={{ fontSize: 48, marginBottom: 8 }}>🎉</div>
            <div style={{ fontFamily: 'var(--font-title)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--green-dark)' }}>
              ¡Aplicaste todos los consejos!
            </div>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-soft)', marginTop: 4 }}>
              Tu huerto está recibiendo el mejor cuidado posible.
            </div>
          </div>
        )}

      </div>
    </div>
  );
}