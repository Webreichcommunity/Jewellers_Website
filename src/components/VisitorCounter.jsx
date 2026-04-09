import { useEffect, useState } from 'react';

const VISITOR_KEY = 'sskharote-visit-count-local';
const VISITOR_DATE_KEY = 'sskharote-last-visit-date';
const COUNT_API_NAMESPACE = 'sskharote_suvarnakar_pvt_ltd';
const COUNT_API_KEY = 'website_visits';

function VisitorCounter() {
  const [count, setCount] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate(),
    ).padStart(2, '0')}`;
    const lastVisitDate = window.localStorage.getItem(VISITOR_DATE_KEY);

    const getLocalFallbackCount = (shouldIncrease) => {
      const current = Number(window.localStorage.getItem(VISITOR_KEY) || 0);
      const nextCount = shouldIncrease ? current + 1 : current;
      window.localStorage.setItem(VISITOR_KEY, String(nextCount));
      if (shouldIncrease) {
        window.localStorage.setItem(VISITOR_DATE_KEY, today);
      }
      return nextCount;
    };

    const getRemoteCount = async (shouldIncrease) => {
      const endpoint = shouldIncrease
        ? `https://api.countapi.xyz/hit/${COUNT_API_NAMESPACE}/${COUNT_API_KEY}`
        : `https://api.countapi.xyz/get/${COUNT_API_NAMESPACE}/${COUNT_API_KEY}`;

      const response = await fetch(endpoint);
      if (!response.ok) {
        throw new Error('Count API error');
      }

      const data = await response.json();
      if (shouldIncrease) {
        window.localStorage.setItem(VISITOR_DATE_KEY, today);
      }
      return Number(data.value || 0);
    };

    const loadCount = async () => {
      const shouldIncrease = lastVisitDate !== today;
      try {
        const value = await getRemoteCount(shouldIncrease);
        if (!cancelled) {
          setCount(value);
        }
      } catch {
        const local = getLocalFallbackCount(shouldIncrease);
        if (!cancelled) {
          setCount(local);
        }
      }
    };

    loadCount();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <p
      className="mt-3 inline-flex w-fit rounded-full border border-[#d0b79b] bg-[#f5e8d8] px-4 py-1 text-xs font-semibold tracking-wide text-velvet-700"
      aria-live="polite"
    >
      Website Visits: <strong className="ml-1">{count ?? 'Loading'}</strong>
    </p>
  );
}

export default VisitorCounter;
