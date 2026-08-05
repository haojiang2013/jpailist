'use client';

import { useState, useEffect, useCallback } from 'react';

interface SavedState {
  favorites: string[];
  compare: string[];
}

const STORAGE_KEY = 'jpailist-saved';
const MAX_COMPARE = 4;

function load(): SavedState {
  if (typeof window === 'undefined') return { favorites: [], compare: [] };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { favorites: [], compare: [] };
}

function save(state: SavedState) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent('saved-changed', { detail: state }));
  } catch {}
}

export function useSavedTools() {
  const [state, setState] = useState<SavedState>({ favorites: [], compare: [] });

  useEffect(() => {
    setState(load());
    const handler = (e: Event) => setState((e as CustomEvent).detail);
    window.addEventListener('saved-changed', handler);
    return () => window.removeEventListener('saved-changed', handler);
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    const next = load();
    const idx = next.favorites.indexOf(id);
    if (idx >= 0) next.favorites.splice(idx, 1);
    else next.favorites.push(id);
    save(next);
  }, []);

  const toggleCompare = useCallback((id: string) => {
    const next = load();
    const idx = next.compare.indexOf(id);
    if (idx >= 0) next.compare.splice(idx, 1);
    else if (next.compare.length < MAX_COMPARE) next.compare.push(id);
    save(next);
  }, []);

  const clearCompare = useCallback(() => {
    const next = load();
    next.compare = [];
    save(next);
  }, []);

  const isFavorite = useCallback((id: string) => state.favorites.includes(id), [state.favorites]);
  const isComparing = useCallback((id: string) => state.compare.includes(id), [state.compare]);

  return { state, toggleFavorite, toggleCompare, clearCompare, isFavorite, isComparing, maxCompare: MAX_COMPARE };
}
