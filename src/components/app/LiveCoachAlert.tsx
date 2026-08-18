import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import type { CoachAlert } from "@/lib/mock-data";

interface LiveCoachAlertProps {
  alerts: CoachAlert[];
  interval?: number; // ms between alerts
}

const TYPE_STYLES = {
  warning: "border-warning/40 bg-warning/8 text-warning",
  info: "border-primary/40 bg-primary/8 text-primary",
  success: "border-success/40 bg-success/8 text-success",
};

export function LiveCoachAlert({ alerts, interval = 8000 }: LiveCoachAlertProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (alerts.length === 0) return;

    const showAlert = () => {
      setVisible(true);
      setTimeout(() => {
        setVisible(false);
        setTimeout(() => {
          setCurrentIndex((i) => (i + 1) % alerts.length);
        }, 400);
      }, 4000);
    };

    showAlert();
    const timer = setInterval(showAlert, interval);
    return () => clearInterval(timer);
  }, [alerts, interval]);

  if (alerts.length === 0) return null;
  const alert = alerts[currentIndex]!;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 20, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 20, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className={cn(
            "fixed bottom-24 right-6 z-50 flex items-center gap-2.5 rounded-lg border px-4 py-2.5 backdrop-blur-md",
            TYPE_STYLES[alert.type],
          )}
        >
          <span className="text-base">{alert.icon}</span>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider">
            {alert.message}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
