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
    <div className="bg-background min-h-screen">
      <div className="mx-auto max-w-3xl px-4 py-8">
        <div className="mb-6">
          <div className="relative flex justify-center items-center">
            <img src="/images/logo.svg" alt={t.app.brand} className="h-7" />
            <div className="right-0 absolute">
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
              <div className="flex flex-col gap-3 mt-8">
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
                <div className="relative bg-primary-light rounded-full h-2">
                  <div
                    className="left-0 absolute inset-y-0 bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="top-0 absolute bg-white/50 w-0.5 h-full"
                      style={{ left: `${(i / steps.length) * 100}%` }}
                    />
                  ))}
                </div>
              </div>
            );
          })()}
        </div>

        <div className="mx-auto max-w-md">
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
    </div>
  );
}

export default App;
