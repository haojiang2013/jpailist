'use client';

import { useSavedTools } from '@/hooks/useSavedTools';

export default function CompareButton({ id }: { id: string }) {
  const { isComparing, toggleCompare, state } = useSavedTools();
  const checked = isComparing(id);
  const full = state.compare.length >= 4 && !checked;

  return (
    <button
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleCompare(id); }}
      disabled={full}
      title={checked ? '比較から外す' : full ? '最大4件まで' : '比較に追加'}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 4,
        padding: '4px 10px', borderRadius: 99,
        border: checked ? '2px solid var(--accent)' : '2px solid var(--border-default)',
        background: checked ? 'var(--accent-light)' : 'var(--bg-surface)',
        cursor: full ? 'default' : 'pointer',
        fontSize: 11, fontWeight: 700,
        color: checked ? 'var(--accent)' : 'var(--text-tertiary)',
        transition: 'all .15s', opacity: full ? 0.4 : 1,
        fontFamily: 'var(--font-sans)'
      }}
      aria-label={checked ? '比較から外す' : '比較に追加'}
    >
      {checked ? '☑ 比較中' : '☐ 比較'}
    </button>
  );
}
