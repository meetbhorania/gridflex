import { useEffect, useState } from "react";
import { X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DemoStep {
  step: number;
  title: string;
  description: string;
  duration: number;
}

const DEMO_STEPS: DemoStep[] = [
  {
    step: 1,
    title: "⚡ New Training Job Detected",
    description: "500 GPU hours • ML Training • Priority: Deferrable",
    duration: 10000,
  },
  {
    step: 2,
    title: "📊 Analyzing Grid Conditions",
    description: "Carbon: 171g CO2/kWh ⚠️ ABOVE CAP (150g) • Price: £0.08/kWh 💰 EXPENSIVE",
    duration: 10000,
  },
  {
    step: 3,
    title: "🧠 Orchestrator Making Decision",
    description: "Checking optimal windows... Found: Glasgow Afternoon ✅ • Savings: £15 + 38kg CO2",
    duration: 10000,
  },
  {
    step: 4,
    title: "🌍 Workload Rescheduled",
    description: "Deferred to Glasgow Afternoon - Save £15, reduce 38kg CO2",
    duration: 10000,
  },
  {
    step: 5,
    title: "💰 Impact Updated",
    description: "✅ Optimization Complete! Saved £15 • Reduced 38kg CO2",
    duration: 5000,
  },
];

interface DemoOverlayProps {
  onClose: () => void;
  onStepChange: (step: number) => void;
}

export const DemoOverlay = ({ onClose, onStepChange }: DemoOverlayProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (currentStep >= DEMO_STEPS.length) {
      setShowConfetti(true);
      const closeTimer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(closeTimer);
    }

    const step = DEMO_STEPS[currentStep];
    onStepChange(step.step);

    // Progress animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const increment = 100 / (step.duration / 50);
        return Math.min(prev + increment, 100);
      });
    }, 50);

    // Move to next step
    const stepTimer = setTimeout(() => {
      setProgress(0);
      setCurrentStep((prev) => prev + 1);
    }, step.duration);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(stepTimer);
    };
  }, [currentStep, onStepChange, onClose]);

  const currentStepData = DEMO_STEPS[currentStep];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      {/* Confetti */}
      {showConfetti && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-10%`,
                width: "10px",
                height: "10px",
                backgroundColor: ["#3b82f6", "#22c55e", "#fb923c", "#a855f7"][Math.floor(Math.random() * 4)],
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Demo Card */}
      <div className="relative bg-card border-2 border-primary rounded-2xl shadow-2xl max-w-2xl w-full mx-4 p-8 animate-scale-in">
        {/* Close Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-4 right-4 hover:bg-destructive/10 hover:text-destructive"
        >
          <X className="h-5 w-5" />
        </Button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-primary/10 rounded-full">
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">🎯 DEMO MODE</h2>
            <p className="text-sm text-muted-foreground">Live Optimization Simulation</p>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 mb-4">
          {DEMO_STEPS.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                idx < currentStep
                  ? "bg-success"
                  : idx === currentStep
                  ? "bg-primary"
                  : "bg-muted"
              }`}
            />
          ))}
        </div>

        {/* Current Step */}
        {currentStepData && (
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-foreground">
                Step {currentStepData.step} of {DEMO_STEPS.length}
              </h3>
              <p className="text-2xl font-bold text-primary">{currentStepData.title}</p>
              <p className="text-muted-foreground">{currentStepData.description}</p>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-success transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Completion Message */}
        {currentStep >= DEMO_STEPS.length && (
          <div className="text-center space-y-4 py-8">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-3xl font-bold text-success">Optimization Complete!</h3>
            <p className="text-muted-foreground">Demo will close automatically in 3 seconds...</p>
          </div>
        )}
      </div>
    </div>
  );
};