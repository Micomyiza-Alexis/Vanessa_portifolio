import { useEffect, useState } from 'react';

export function useCountUp(target, shouldStart, duration = 1400) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) {
      return undefined;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [shouldStart, target, duration]);

  return count;
}
