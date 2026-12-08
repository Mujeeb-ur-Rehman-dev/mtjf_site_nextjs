'use client';

import { useMemo, useCallback, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { navigateWithState, getNavigationState } from './navigationState';

export function useNavigate() {
  const router = useRouter();
  return useCallback(
    (to, options) => {
      if (typeof to === 'number') {
        if (to === -1) router.back();
        return;
      }
      navigateWithState(router, to, options);
    },
    [router]
  );
}

export function useLocation() {
  const pathname = usePathname() || '/';
  const [search, setSearch] = useState('');
  const [hash, setHash] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    queueMicrotask(() => {
      setSearch(window.location.search || '');
      setHash(window.location.hash || '');
    });
  }, [pathname]);

  const state = useMemo(() => getNavigationState(pathname), [pathname]);

  return useMemo(
    () => ({ pathname, search, hash, state }),
    [pathname, search, hash, state]
  );
}
