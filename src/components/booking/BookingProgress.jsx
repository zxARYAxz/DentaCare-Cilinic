import { useLanguage } from '../../context/LanguageContext';

export default function BookingProgress({ currentStep, totalSteps = 7 }) {
  const { t } = useLanguage();

  const steps = [
    t('Info', 'اطلاعات'),
    t('Service', 'خدمت'),
    t('Doctor', 'پزشک'),
    t('Date & Time', 'تاریخ'),
    t('Summary', 'خلاصه'),
    t('Payment', 'پرداخت'),
    t('Done', 'تمام'),
  ];

  return (
    <div className="mb-10">
      <div className="flex items-center justify-between">
        {steps.map((label, index) => {
          const stepNum = index + 1;
          const isActive = stepNum === currentStep;
          const isComplete = stepNum < currentStep;

          return (
            <div key={label} className="flex flex-1 flex-col items-center">
              <div className="flex w-full items-center">
                {index > 0 && (
                  <div
                    className={`h-0.5 flex-1 ${isComplete || isActive ? 'bg-teal' : 'bg-gray-200'}`}
                  />
                )}
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    isComplete
                      ? 'bg-teal text-white'
                      : isActive
                        ? 'bg-teal text-white ring-4 ring-teal/20'
                        : 'bg-gray-200 text-clinic-muted'
                  }`}
                >
                  {isComplete ? '✓' : stepNum}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 ${isComplete ? 'bg-teal' : 'bg-gray-200'}`}
                  />
                )}
              </div>
              <span
                className={`mt-2 hidden text-xs sm:block ${
                  isActive ? 'font-semibold text-teal' : 'text-clinic-muted'
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
