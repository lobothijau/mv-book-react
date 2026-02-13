import { useBookingStore } from '@/stores/bookingStore';
import {
  PatientScreen,
  ReasonsScreen,
  VetSelectionScreen,
  OtpScreen,
  SuccessScreen,
} from '@/screens';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from '@/i18n';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

function App() {
  const currentScreen = useBookingStore((state) => state.currentScreen);
  const { t } = useTranslation();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'patient':
        return <PatientScreen />;
      case 'reasons':
        return <ReasonsScreen />;
      case 'vet-selection':
        return <VetSelectionScreen />;
      case 'otp':
        return <OtpScreen />;
      case 'success':
        return <SuccessScreen />;
      default:
        return <PatientScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-6">
          <div className="relative flex items-center justify-center">
            <img src="/images/logo.svg" alt={t.app.brand} className="h-7" />
            <div className="absolute right-0">
              <LanguageSwitcher />
            </div>
          </div>
          {(() => {
            const steps = [
              { label: t.app.steps.basicInfo, screens: ['patient'] },
              { label: t.app.steps.chooseSlot, screens: ['reasons', 'vet-selection'] },
              { label: t.app.steps.verify, screens: ['otp'] },
              { label: t.app.steps.confirmed, screens: ['success'] },
            ];
            const currentStepIndex = steps.findIndex((step) =>
              step.screens.includes(currentScreen)
            );
            const progress = ((currentStepIndex + 1) / steps.length) * 100;

            return (
              <div className="mt-3 flex flex-col gap-3">
                <div className="flex items-center">
                  {steps.map((step, index) => (
                    <span
                      key={step.label}
                      className={`flex-1 text-xs ${index === 0 ? 'text-left' : index === steps.length - 1 ? 'text-right' : 'text-center'} ${
                        index <= currentStepIndex
                          ? 'text-primary'
                          : 'text-placeholder'
                      }`}
                    >
                      {step.label}
                    </span>
                  ))}
                </div>
                <div className="relative h-2 rounded-full bg-primary-light">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="absolute top-0 h-full w-0.5 bg-white/50"
                      style={{ left: `${(i / steps.length) * 100}%` }}
                    />
                  ))}
                </div>
              </div>
            );
          })()}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
