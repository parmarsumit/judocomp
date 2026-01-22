import { motion } from "motion/react";
import { Check } from "lucide-react";
import { StepOne } from "./steps/StepOne";
import { StepTwo } from "./steps/StepTwo";
import { StepThree } from "./steps/StepThree";

interface SignupPanelProps {
  currentStep: number;
  setCurrentStep: (step: number) => void;
  formData: {
    email: string;
    password: string;
    fullName: string;
    company: string;
    role: string;
    teamSize: string;
  };
  updateFormData: (data: Partial<SignupPanelProps["formData"]>) => void;
}

const steps = [
  { number: 1, title: "Account" },
  { number: 2, title: "Profile" },
  { number: 3, title: "Preferences" },
];

export function SignupPanel({
  currentStep,
  setCurrentStep,
  formData,
  updateFormData,
}: SignupPanelProps) {
  return (
    <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 py-12 sm:px-12 lg:px-16">
      <div className="w-full max-w-md mx-auto">
        {/* Logo */}
        <div className="mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white">
            <span className="text-2xl">✦</span>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      currentStep > step.number
                        ? "bg-indigo-600 text-white"
                        : currentStep === step.number
                        ? "bg-indigo-600 text-white"
                        : "bg-gray-200 text-gray-400"
                    }`}
                  >
                    {currentStep > step.number ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <span>{step.number}</span>
                    )}
                  </div>
                  <span
                    className={`text-xs mt-2 ${
                      currentStep >= step.number ? "text-gray-900" : "text-gray-400"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-[2px] flex-1 mx-2 transition-all ${
                      currentStep > step.number ? "bg-indigo-600" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Title */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Create your account</h1>
          <p className="text-gray-600">
            {currentStep === 1 && "Start your journey with us"}
            {currentStep === 2 && "Tell us about yourself"}
            {currentStep === 3 && "Just a few more details"}
          </p>
        </div>

        {/* Form Steps */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {currentStep === 1 && (
            <StepOne
              formData={formData}
              updateFormData={updateFormData}
              onNext={() => setCurrentStep(2)}
            />
          )}
          {currentStep === 2 && (
            <StepTwo
              formData={formData}
              updateFormData={updateFormData}
              onNext={() => setCurrentStep(3)}
              onBack={() => setCurrentStep(1)}
            />
          )}
          {currentStep === 3 && (
            <StepThree
              formData={formData}
              updateFormData={updateFormData}
              onBack={() => setCurrentStep(2)}
            />
          )}
        </motion.div>
      </div>
    </div>
  );
}
