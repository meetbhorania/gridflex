import { useState, useEffect } from "react";

export const useCountdown = (targetHour: number, targetMinute: number = 0) => {
  const [countdown, setCountdown] = useState("");
  const [isActive, setIsActive] = useState(false);
  const [remainingMinutes, setRemainingMinutes] = useState(0);

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const currentSecond = now.getSeconds();

      // Create target time today
      const target = new Date();
      target.setHours(targetHour, targetMinute, 0, 0);

      // If target has passed today, set it for tomorrow
      if (now > target) {
        target.setDate(target.getDate() + 1);
      }

      const diff = target.getTime() - now.getTime();
      
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      // Check if we're in the active window (within 3 hours)
      const activeStart = targetHour - 3;
      const isInWindow = 
        (currentHour === targetHour && currentMinute >= targetMinute) ||
        (currentHour > targetHour && currentHour < targetHour + 3);
      
      setIsActive(isInWindow);
      setRemainingMinutes(hours * 60 + minutes);

      if (isInWindow) {
        const endTarget = new Date();
        endTarget.setHours(targetHour + 3, 0, 0, 0);
        const endDiff = endTarget.getTime() - now.getTime();
        const endHours = Math.floor(endDiff / (1000 * 60 * 60));
        const endMinutes = Math.floor((endDiff % (1000 * 60 * 60)) / (1000 * 60));
        setCountdown(`Active NOW (${endHours}h ${endMinutes}m remaining)`);
      } else if (hours < 24) {
        setCountdown(`Starts in ${hours}h ${minutes}m ${seconds}s`);
      } else {
        const days = Math.floor(hours / 24);
        const remainingHours = hours % 24;
        setCountdown(`Starts in ${days}d ${remainingHours}h ${minutes}m`);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [targetHour, targetMinute]);

  return { countdown, isActive, remainingMinutes };
};