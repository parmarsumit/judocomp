import { useState } from "react";
import { CarouselPanel } from "./CarouselPanel";
import { SignupPanel } from "./SignupPanel";

export function SignupFlow() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    company: "",
    role: "",
    teamSize: "",
  });

  const updateFormData = (data: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Panel - Carousel */}
      <CarouselPanel />

      {/* Right Panel - Signup Form */}
      <SignupPanel
        currentStep={currentStep}
        setCurrentStep={setCurrentStep}
        formData={formData}
        updateFormData={updateFormData}
      />
    </div>
  );
}
