import { useEffect, useState, useSyncExternalStore } from 'react';

export type ColorScheme = 'light' | 'dark';
const media = window.matchMedia('(prefers-color-scheme: dark)');
const subscribe = (notify: () => void) => {
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
};

export function useColorScheme() {
  const dark = useSyncExternalStore(subscribe, () => media.matches);
  const [override, setOverride] = useState(document.documentElement.dataset.preference);
  const scheme: ColorScheme =
    override === 'dark' || override === 'light' ? override : dark ? 'dark' : 'light';
  const next = scheme === 'dark' ? 'light' : 'dark';

  useEffect(() => {
    document.documentElement.dataset.theme = scheme;
    const background = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((tag) => tag.setAttribute('content', background));
  }, [scheme]);

  function toggle() {
    setOverride(next);
    try {
      localStorage.setItem('russ.social.theme', next);
    } catch {
      /* Session only. */
    }
  }

  return { scheme, next, toggle };
}
