'use client';

import { useSavedTools } from '@/hooks/useSavedTools';

export default function FavoriteButton({ id, size }: { id: string; size?: 'sm' | 'md' }) {
  const { isFavorite, toggleFavorite } = useSavedTools();
  const active = isFavorite(id);
  const s = size === 'sm' ? { w: 30, h: 30, f: 13 } : { w: 38, h: 38, f: 16 };

  return (
    <button
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(id); }}
      title={active ? 'お気に入りから削除' : 'お気に入りに追加'}
      style={{
        width: s.w, height: s.h, borderRadius: '50%',
        border: active ? '2px solid var(--jp-red)' : '2px solid var(--border-default)',
        background: active ? 'var(--jp-red-bg)' : 'var(--bg-surface)',
        cursor: 'pointer', fontSize: s.f, display: 'inline-flex',
        alignItems: 'center', justifyContent: 'center',
        transition: 'all .2s', flexShrink: 0,
        lineHeight: 1
      }}
      aria-label={active ? 'お気に入りから削除' : 'お気に入りに追加'}
    >
      {active ? '❤️' : '🤍'}
    </button>
  );
}
