import { useEffect, useRef, useState } from "react";

export function useCountUp(target: number, opts?: { duration?: number; start?: boolean; decimals?: number }) {
  const { duration = 1200, start = true, decimals = 0 } = opts ?? {};
  const [value, setValue] = useState(0);
  const valRef = useRef(0);

  useEffect(() => {
    if (!start) return;
    const t0 = performance.now();
    const startValue = valRef.current;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      valRef.current = startValue + (target - startValue) * eased;
      setValue(valRef.current);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);

  return decimals === 0 ? Math.round(value) : Number(value.toFixed(decimals));
}

export function useInView<T extends Element>(opts?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    if (typeof window === "undefined" || typeof window.IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, { threshold: 0.2, ...opts });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}
