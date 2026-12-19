import { useCallback, useEffect, useRef, useState } from 'react';

export function useHold({ duration = 2000, onComplete } = {}) {
  const [isHolding, setIsHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  const rafRef = useRef(null);
  const startTimeRef = useRef(0);
  const activeRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const stopHold = useCallback((resetCompleted = false) => {
    activeRef.current = false;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setIsHolding(false);
    setProgress(0);
    if (resetCompleted) {
      setCompleted(false);
    }
  }, []);

  const tick = useCallback(() => {
    if (!activeRef.current) return;
    const elapsed = performance.now() - startTimeRef.current;
    const ratio = Math.min(1, elapsed / duration);
    setProgress(ratio);

    if (ratio >= 1) {
      activeRef.current = false;
      rafRef.current = null;
      setIsHolding(false);
      setCompleted(true);
      if (onCompleteRef.current) {
        onCompleteRef.current();
      }
      return;
    }

    rafRef.current = requestAnimationFrame(tick);
  }, [duration]);

  const startHold = useCallback(() => {
    if (activeRef.current) return;
    activeRef.current = true;
    setCompleted(false);
    setIsHolding(true);
    setProgress(0);
    startTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(tick);
  }, [tick]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return {
    isHolding,
    progress,
    completed,
    startHold,
    cancelHold: () => stopHold(false),
    resetHold: () => stopHold(true)
  };
}
