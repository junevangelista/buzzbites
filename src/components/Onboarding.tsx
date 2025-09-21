import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { 
  ChefHat, 
  ArrowRight, 
  Coffee, 
  Pizza, 
  Utensils, 
  IceCream,
  Wine,
  Cake,
  Users,
  MapPin,
  CheckCircle
} from "lucide-react";

interface OnboardingProps {
  onComplete: () => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    businessName: "",
    businessType: "",
    location: "",
    teamSize: "",
    goals: [] as string[]
  });

  const totalSteps = 3;
  const progress = (currentStep / totalSteps) * 100;

  const businessTypes = [
    { id: "restaurant", label: "Restaurant", icon: Utensils },
    { id: "cafe", label: "Cafe/Coffee Shop", icon: Coffee },
    { id: "bakery", label: "Bakery", icon: Cake },
    { id: "pizzeria", label: "Pizzeria", icon: Pizza },
    { id: "bar", label: "Bar/Pub", icon: Wine },
    { id: "ice-cream", label: "Ice Cream Shop", icon: IceCream },
    { id: "food-truck", label: "Food Truck", icon: ChefHat },
    { id: "other", label: "Other F&B", icon: Utensils }
  ];

  const goals = [
    "Increase social media engagement",
    "Drive more foot traffic",
    "Promote new menu items",
    "Build brand awareness",
    "Boost online orders",
    "Attract younger customers"
  ];

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const toggleGoal = (goal: string) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goal) 
        ? prev.goals.filter(g => g !== goal)
        : [...prev.goals, goal]
    }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.businessName && formData.businessType;
      case 2:
        return formData.location && formData.teamSize;
      case 3:
        return formData.goals.length > 0;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <ChefHat className="text-primary" size={40} />
            <h1 className="text-3xl font-bold text-primary">F&B Creator</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Let's set up your account to create amazing campaigns
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Step {currentStep} of {totalSteps}</span>
            <span className="text-sm text-muted-foreground">{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="text-center">
              {currentStep === 1 && "Tell us about your business"}
              {currentStep === 2 && "A few more details"}
              {currentStep === 3 && "What are your main goals?"}
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Step 1: Business Info */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="businessName">Business Name</Label>
                  <Input
                    id="businessName"
                    placeholder="Enter your business name"
                    value={formData.businessName}
                    onChange={(e) => setFormData(prev => ({ ...prev, businessName: e.target.value }))}
                  />
                </div>

                <div className="space-y-3">
                  <Label>Business Type</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {businessTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <Button
                          key={type.id}
                          variant={formData.businessType === type.id ? "default" : "outline"}
                          className="h-auto p-4 flex flex-col items-center space-y-2"
                          onClick={() => setFormData(prev => ({ ...prev, businessType: type.id }))}
                        >
                          <Icon size={24} />
                          <span className="text-xs text-center">{type.label}</span>
                        </Button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Location & Team */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="location">
                    <MapPin className="inline mr-2" size={16} />
                    Location (City, Country)
                  </Label>
                  <Input
                    id="location"
                    placeholder="e.g., New York, USA"
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label>
                    <Users className="inline mr-2" size={16} />
                    Team Size
                  </Label>
                  <Select onValueChange={(value) => setFormData(prev => ({ ...prev, teamSize: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select team size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="solo">Just me</SelectItem>
                      <SelectItem value="small">2-5 people</SelectItem>
                      <SelectItem value="medium">6-20 people</SelectItem>
                      <SelectItem value="large">21+ people</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Step 3: Goals */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Select all that apply to help us personalize your experience:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {goals.map((goal) => (
                    <Button
                      key={goal}
                      variant={formData.goals.includes(goal) ? "default" : "outline"}
                      className="justify-start h-auto p-4 text-left"
                      onClick={() => toggleGoal(goal)}
                    >
                      <div className="flex items-center space-x-3">
                        {formData.goals.includes(goal) && (
                          <CheckCircle size={16} className="text-primary-foreground" />
                        )}
                        <span>{goal}</span>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between pt-6 border-t">
              <Button 
                variant="outline" 
                onClick={handleBack}
                disabled={currentStep === 1}
              >
                Back
              </Button>
              
              <Button 
                onClick={handleNext}
                disabled={!canProceed()}
                className="flex items-center space-x-2"
              >
                <span>{currentStep === totalSteps ? "Get Started" : "Next"}</span>
                <ArrowRight size={16} />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Skip Option */}
        <div className="text-center mt-6">
          <Button variant="ghost" onClick={onComplete} className="text-muted-foreground">
            Skip setup for now
          </Button>
        </div>
      </div>
    </div>
  );
}