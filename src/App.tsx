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
      <div className="max-w-md mx-auto px-4 py-8">
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-primary">{t.app.brand}</h2>
            <LanguageSwitcher />
          </div>
          <div className="flex gap-1 mt-2">
            {['patient', 'reasons', 'vet-selection', 'otp', 'success'].map((screen, index) => {
              const screens = ['patient', 'reasons', 'vet-selection', 'otp', 'success'];
              const currentIndex = screens.indexOf(currentScreen);
              const isCompleted = index < currentIndex;
              const isCurrent = screen === currentScreen;

              if (currentScreen === 'success') {
                return null;
              }

              return (
                <div
                  key={screen}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    isCompleted
                      ? 'bg-primary'
                      : isCurrent
                        ? 'bg-primary/50'
                        : 'bg-muted'
                  }`}
                />
              );
            })}
          </div>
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
