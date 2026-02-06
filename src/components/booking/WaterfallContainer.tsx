import { useRef, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';

interface WaterfallContainerProps {
  children: React.ReactNode;
  className?: string;
  activeStepIndex?: number;
}

export function WaterfallContainer({
  children,
  className,
  activeStepIndex,
}: WaterfallContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeStepIndex !== undefined && containerRef.current) {
      const container = containerRef.current;
      const steps = container.querySelectorAll('[data-waterfall-step]');
      const activeStep = steps[activeStepIndex];

      if (activeStep) {
        setTimeout(() => {
          activeStep.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
      }
    }
  }, [activeStepIndex]);

  return (
    <div ref={containerRef} className={cn('flex flex-col gap-6', className)}>
      <AnimatePresence mode="sync">{children}</AnimatePresence>
    </div>
  );
}
