import { Briefcase, Users } from "lucide-react";

interface StepThreeProps {
  formData: {
    role: string;
    teamSize: string;
  };
  updateFormData: (data: Partial<StepThreeProps["formData"]>) => void;
  onBack: () => void;
}

const roles = [
  "Product Manager",
  "Designer",
  "Developer",
  "Marketing",
  "Sales",
  "Other",
];

const teamSizes = ["Just me", "2-10", "11-50", "51-200", "200+"];

export function StepThree({ formData, updateFormData, onBack }: StepThreeProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.role && formData.teamSize) {
      // Here you would typically submit the form
      alert("Sign up successful! Welcome aboard! 🎉");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm mb-2 text-gray-700">
          <Briefcase className="inline w-4 h-4 mr-1" />
          What's your role?
        </label>
        <div className="grid grid-cols-2 gap-2">
          {roles.map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => updateFormData({ role })}
              className={`px-4 py-3 border-2 rounded-lg transition-all ${
                formData.role === role
                  ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm mb-2 text-gray-700">
          <Users className="inline w-4 h-4 mr-1" />
          Team size
        </label>
        <div className="grid grid-cols-3 gap-2">
          {teamSizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => updateFormData({ teamSize: size })}
              className={`px-4 py-3 border-2 rounded-lg transition-all ${
                formData.teamSize === size
                  ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4">
        <p className="text-sm text-indigo-900">
          💡 <strong>Pro tip:</strong> We'll customize your experience based on your team
          size and role to help you get the most out of our platform.
        </p>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onBack}
          className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          type="submit"
          className="flex-1 bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!formData.role || !formData.teamSize}
        >
          Complete Sign Up
        </button>
      </div>
    </form>
  );
}
