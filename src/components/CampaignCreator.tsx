import { useState, useCallback } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { DesignCreator } from "./DesignCreator";
import { AudienceSelector } from "./AudienceSelector";
import { PackageSelector } from "./PackageSelector";
import { CampaignReview } from "./CampaignReview";
import { SocialMediaPreviews } from "./SocialMediaPreviews";
import { 
  ArrowLeft, 
  ArrowRight, 
  Palette, 
  Users, 
  CheckCircle,
  Eye,
  DollarSign
} from "lucide-react";

interface CampaignData {
  design: {
    baseImage: string | null;
    textOverlays: any[];
  };
  audience: {
    locations: string[];
    demographics: any;
    interests: string[];
    customAudiences: string[];
  };
  package: {
    selectedPackage: any;
    isCustom: boolean;
    customBudget: number;
    customDuration: number;
    finalBudget: number;
    finalDuration: number;
  };
  campaign: {
    name: string;
    budget: number;
    duration: number;
  };
}

export function CampaignCreator() {
  const [currentStep, setCurrentStep] = useState(1);
  const [campaignData, setCampaignData] = useState<CampaignData>({
    design: {
      baseImage: null,
      textOverlays: []
    },
    audience: {
      locations: [],
      demographics: {},
      interests: [],
      customAudiences: []
    },
    package: {
      selectedPackage: null,
      isCustom: false,
      customBudget: 100,
      customDuration: 14,
      finalBudget: 0,
      finalDuration: 0
    },
    campaign: {
      name: "",
      budget: 0,
      duration: 7
    }
  });

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const steps = [
    {
      id: 1,
      title: "Design Creation",
      description: "Create your ad design",
      icon: Palette,
      component: DesignCreator
    },
    {
      id: 2,
      title: "Audience Selection",
      description: "Target your audience",
      icon: Users,
      component: AudienceSelector
    },
    {
      id: 3,
      title: "Package Selection",
      description: "Choose your budget",
      icon: DollarSign,
      component: PackageSelector
    },
    {
      id: 4,
      title: "Review & Publish",
      description: "Review and launch",
      icon: Eye,
      component: CampaignReview
    }
  ];

  const currentStepData = steps[currentStep - 1];
  const CurrentComponent = currentStepData.component;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateCampaignData = useCallback((section: keyof CampaignData, data: any) => {
    setCampaignData(prev => ({
      ...prev,
      [section]: { ...prev[section], ...data }
    }));
  }, []);

  const canProceedToNext = () => {
    switch (currentStep) {
      case 1:
        return campaignData.design.baseImage !== null;
      case 2:
        return campaignData.audience.locations.length > 0;
      case 3:
        return campaignData.package.finalBudget > 0 && campaignData.package.finalDuration > 0;
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1>Create New Campaign</h1>
            <p className="text-muted-foreground">Build your F&B social media campaign step by step</p>
          </div>
          <Badge variant="outline" className="px-3 py-1">
            Step {currentStep} of {totalSteps}
          </Badge>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Progress</span>
            <span className="text-sm text-muted-foreground">{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Navigation */}
        <div className="flex items-center justify-between mb-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = step.id === currentStep;
            const isCompleted = step.id < currentStep;
            
            return (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center space-y-2">
                  <div 
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors ${
                      isCompleted 
                        ? 'bg-primary border-primary text-primary-foreground' 
                        : isActive 
                        ? 'border-primary text-primary bg-primary/10'
                        : 'border-muted-foreground/30 text-muted-foreground'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle size={20} />
                    ) : (
                      <Icon size={20} />
                    )}
                  </div>
                  <div className="text-center">
                    <p className={`text-sm font-medium ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div 
                    className={`flex-1 h-px mx-4 ${
                      step.id < currentStep ? 'bg-primary' : 'bg-muted-foreground/30'
                    }`} 
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content Area with Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-8">
        {/* Preview Panel - Desktop */}
        <div className="hidden xl:block xl:col-span-1">
          <SocialMediaPreviews 
            baseImage={campaignData.design.baseImage}
            textOverlays={campaignData.design.textOverlays}
          />
        </div>

        {/* Step Content */}
        <div className="xl:col-span-3">
          {/* Mobile Preview - Show on smaller screens */}
          <div className="xl:hidden mb-6">
            <SocialMediaPreviews 
              baseImage={campaignData.design.baseImage}
              textOverlays={campaignData.design.textOverlays}
            />
          </div>

          <Card>
            <CardContent className="p-0">
              <CurrentComponent 
                data={campaignData}
                onUpdate={updateCampaignData}
                onNext={handleNext}
                onBack={handleBack}
                canProceed={canProceedToNext()}
              />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <Button 
          variant="outline" 
          onClick={handleBack}
          disabled={currentStep === 1}
          className="flex items-center space-x-2"
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </Button>

        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <span>Need help?</span>
          <Button variant="link" className="p-0 h-auto">
            View Guide
          </Button>
        </div>

        <Button 
          onClick={handleNext}
          disabled={!canProceedToNext()}
          className="flex items-center space-x-2"
        >
          <span>
            {currentStep === totalSteps ? "Publish Campaign" : "Continue"}
          </span>
          {currentStep < totalSteps && <ArrowRight size={16} />}
        </Button>
      </div>
    </div>
  );
}