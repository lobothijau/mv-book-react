import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

interface WaterfallStepProps {
  children: React.ReactNode;
  isVisible: boolean;
  className?: string;
}

export function WaterfallStep({ children, isVisible, className }: WaterfallStepProps) {
  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn('w-full', className)}
    >
      {children}
    </motion.div>
  );
}
