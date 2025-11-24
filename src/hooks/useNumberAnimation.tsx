import { useState, useEffect } from "react";

export const useNumberAnimation = (targetValue: number, duration: number = 500) => {
  const [displayValue, setDisplayValue] = useState(targetValue);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (displayValue === targetValue) return;

    setIsAnimating(true);
    const startValue = displayValue;
    const diff = targetValue - startValue;
    const steps = Math.max(20, Math.abs(diff));
    const stepDuration = duration / steps;
    const increment = diff / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        setDisplayValue(targetValue);
        setIsAnimating(false);
        clearInterval(interval);
      } else {
        setDisplayValue(startValue + increment * currentStep);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [targetValue, duration]);

  return { displayValue, isAnimating };
};