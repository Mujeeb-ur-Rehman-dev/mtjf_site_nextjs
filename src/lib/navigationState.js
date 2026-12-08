'use client';

const NAV_STATE_KEY = 'mtj_nav_state';

/**
 * Store navigation state in sessionStorage before calling router.push/replace,
 * mimicking react-router-dom's location.state in Next.js App Router.
 */
export function setNavigationState(pathname, state) {
  if (typeof window === 'undefined' || !state) return;
  try {
    sessionStorage.setItem(
      NAV_STATE_KEY,
      JSON.stringify({ pathname, state, ts: Date.now() })
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function getNavigationState(currentPathname) {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(NAV_STATE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    // Match pathname if provided, or allow if within 10 seconds
    if (currentPathname && parsed.pathname && parsed.pathname !== currentPathname) {
      return null;
    }
    return parsed.state || null;
  } catch {
    return null;
  }
}

export function navigateWithState(router, target, options = {}) {
  const { state, replace = false } = options;
  let href = target;
  let pathname = target;
  if (target && typeof target === 'object') {
    pathname = target.pathname || '/';
    const search = target.search || '';
    const hash = target.hash || '';
    href = `${pathname}${search}${hash}`;
  } else if (typeof target === 'string') {
    pathname = target.split('?')[0].split('#')[0];
  }
  if (state) {
    setNavigationState(pathname, state);
  }
  if (replace) {
    router.replace(href);
  } else {
    router.push(href);
  }
}
