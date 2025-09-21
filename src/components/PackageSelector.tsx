import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Slider } from "./ui/slider";
import { Switch } from "./ui/switch";
import { 
  DollarSign, 
  Users, 
  Calendar,
  TrendingUp,
  CheckCircle,
  Star,
  Zap,
  Target,
  BarChart3,
  Settings
} from "lucide-react";
import { campaignPackages, customPackageDefaults, CampaignPackage } from "./constants/package-data";
import { calculateCampaignMetrics } from "./utils/audience-utils";

interface PackageSelectorProps {
  data: any;
  onUpdate: (section: string, data: any) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
}

export function PackageSelector({ data, onUpdate, canProceed }: PackageSelectorProps) {
  const [selectedPackage, setSelectedPackage] = useState<CampaignPackage | null>(
    data.package?.selectedPackage || null
  );
  const [isCustom, setIsCustom] = useState(data.package?.isCustom || false);
  const [customBudget, setCustomBudget] = useState(data.package?.customBudget || customPackageDefaults.defaultBudget);
  const [customDuration, setCustomDuration] = useState(data.package?.customDuration || customPackageDefaults.defaultDuration);

  // Update parent data when package selection changes
  useEffect(() => {
    onUpdate('package', {
      selectedPackage: isCustom ? null : selectedPackage,
      isCustom,
      customBudget: isCustom ? customBudget : selectedPackage?.price || 0,
      customDuration: isCustom ? customDuration : selectedPackage?.duration || 0,
      finalBudget: isCustom ? customBudget : selectedPackage?.price || 0,
      finalDuration: isCustom ? customDuration : selectedPackage?.duration || 0
    });
  }, [selectedPackage, isCustom, customBudget, customDuration]);

  const handlePackageSelect = (pkg: CampaignPackage) => {
    setSelectedPackage(pkg);
    setIsCustom(false);
  };

  const handleCustomToggle = (enabled: boolean) => {
    setIsCustom(enabled);
    if (!enabled && campaignPackages.length > 0) {
      // Default to Growth package when switching from custom
      const growthPackage = campaignPackages.find(p => p.recommended) || campaignPackages[1];
      setSelectedPackage(growthPackage);
    }
  };

  // Calculate estimates for custom package
  const customMetrics = calculateCampaignMetrics(customBudget, customDuration);
  const estimatedReach = Math.floor(customBudget * 50); // Rough estimate
  const audienceMultiplier = data.audience?.locations?.length > 0 ? 0.8 : 1; // Reduce reach if targeting is very specific

  const currentPackageData = isCustom 
    ? {
        price: customBudget,
        duration: customDuration,
        estimatedReach: Math.floor(estimatedReach * audienceMultiplier),
        estimatedImpressions: customMetrics.estimatedImpressions,
        estimatedClicks: customMetrics.estimatedClicks
      }
    : selectedPackage;

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2>Choose Your Campaign Package</h2>
        <p className="text-muted-foreground">Select a pre-built package or customize your budget and duration</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Package Options */}
        <div className="lg:col-span-3">
          {/* Toggle between pre-built and custom */}
          <div className="flex items-center justify-between mb-6 p-4 bg-muted/50 rounded-lg">
            <div>
              <Label htmlFor="custom-toggle">Custom Budget</Label>
              <p className="text-sm text-muted-foreground">Create your own package with flexible budget and duration</p>
            </div>
            <Switch 
              id="custom-toggle"
              checked={isCustom} 
              onCheckedChange={handleCustomToggle} 
            />
          </div>

          {!isCustom ? (
            /* Pre-defined Packages */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {campaignPackages.map((pkg) => (
                <Card 
                  key={pkg.id}
                  className={`cursor-pointer transition-all relative ${
                    selectedPackage?.id === pkg.id 
                      ? 'ring-2 ring-primary bg-primary/5' 
                      : 'hover:shadow-md'
                  }`}
                  onClick={() => handlePackageSelect(pkg)}
                >
                  {pkg.recommended && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-accent text-accent-foreground">
                        <Star size={12} className="mr-1" />
                        Recommended
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className="text-center pb-4">
                    <div className="text-3xl mb-2">{pkg.icon}</div>
                    <CardTitle>{pkg.name}</CardTitle>
                    <div className="text-2xl font-bold text-primary">
                      ${pkg.price}
                      <span className="text-sm text-muted-foreground"> total</span>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground text-center">
                      {pkg.description}
                    </p>
                    
                    <Separator />
                    
                    {/* Key Metrics */}
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="text-center p-2 bg-muted/30 rounded">
                        <Users size={16} className="mx-auto mb-1 text-primary" />
                        <p className="font-medium">{pkg.estimatedReach.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">Reach</p>
                      </div>
                      <div className="text-center p-2 bg-muted/30 rounded">
                        <Calendar size={16} className="mx-auto mb-1 text-primary" />
                        <p className="font-medium">{pkg.duration} days</p>
                        <p className="text-xs text-muted-foreground">Duration</p>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    {/* Features */}
                    <div className="space-y-2">
                      {pkg.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm">
                          <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            /* Custom Package Builder */
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings size={20} />
                  <span>Custom Package Builder</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="custom-budget">
                        Daily Budget: ${customBudget}
                      </Label>
                      <Slider
                        id="custom-budget"
                        min={customPackageDefaults.minBudget}
                        max={customPackageDefaults.maxBudget}
                        step={5}
                        value={[customBudget]}
                        onValueChange={([value]) => setCustomBudget(value)}
                        className="mt-2"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>${customPackageDefaults.minBudget}</span>
                        <span>${customPackageDefaults.maxBudget}</span>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="custom-duration">
                        Campaign Duration: {customDuration} days
                      </Label>
                      <Slider
                        id="custom-duration"
                        min={customPackageDefaults.minDuration}
                        max={customPackageDefaults.maxDuration}
                        step={1}
                        value={[customDuration]}
                        onValueChange={([value]) => setCustomDuration(value)}
                        className="mt-2"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>{customPackageDefaults.minDuration} day</span>
                        <span>{customPackageDefaults.maxDuration} days</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-primary/5 rounded-lg">
                      <h4 className="font-medium mb-3">Estimated Performance</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total Budget:</span>
                          <span className="font-medium">${customBudget * customDuration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Est. Reach:</span>
                          <span className="font-medium">{Math.floor(estimatedReach * audienceMultiplier).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Est. Impressions:</span>
                          <span className="font-medium">{customMetrics.estimatedImpressions.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Est. Clicks:</span>
                          <span className="font-medium">{customMetrics.estimatedClicks.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-muted/30 rounded-lg">
                      <h4 className="font-medium mb-2">Custom Package Includes:</h4>
                      <div className="space-y-1 text-sm">
                        {[
                          "Flexible budget & duration",
                          "Standard targeting options", 
                          "Basic reporting",
                          "Facebook & Instagram",
                          "Email support"
                        ].map((feature, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle size={12} className="text-green-500" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Package Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 size={20} />
                <span>Selected Package</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {currentPackageData ? (
                <div className="space-y-4">
                  <div className="text-center p-4 bg-primary/5 rounded-lg">
                    <p className="text-2xl font-bold text-primary">
                      ${currentPackageData.price * currentPackageData.duration}
                    </p>
                    <p className="text-sm text-muted-foreground">Total Investment</p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Daily Budget:</span>
                      <span className="font-medium">${currentPackageData.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="font-medium">{currentPackageData.duration} days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Package Type:</span>
                      <span className="font-medium">{isCustom ? 'Custom' : selectedPackage?.name}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                      Expected Results
                    </Label>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="text-center p-2 bg-muted/50 rounded">
                        <TrendingUp size={12} className="mx-auto mb-1" />
                        <p className="font-medium">{currentPackageData.estimatedReach.toLocaleString()}</p>
                        <p className="text-muted-foreground">Reach</p>
                      </div>
                      <div className="text-center p-2 bg-muted/50 rounded">
                        <Target size={12} className="mx-auto mb-1" />
                        <p className="font-medium">{currentPackageData.estimatedClicks.toLocaleString()}</p>
                        <p className="text-muted-foreground">Clicks</p>
                      </div>
                    </div>
                  </div>

                  {!isCustom && selectedPackage?.recommended && (
                    <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg">
                      <div className="flex items-center space-x-2 text-accent-foreground">
                        <Zap size={14} />
                        <span className="text-sm font-medium">Most Popular Choice</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Recommended for growing F&B businesses
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <DollarSign size={48} className="mx-auto mb-3 opacity-50" />
                  <p>Select a package to see details</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Package Comparison */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Comparison</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {campaignPackages.map((pkg) => (
                <div 
                  key={pkg.id}
                  className={`flex items-center justify-between p-2 rounded text-sm ${
                    selectedPackage?.id === pkg.id && !isCustom
                      ? 'bg-primary/10 border border-primary/20'
                      : 'bg-muted/30'
                  }`}
                >
                  <div>
                    <p className="font-medium">{pkg.icon} {pkg.name}</p>
                    <p className="text-xs text-muted-foreground">${pkg.price}/day</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{pkg.estimatedReach.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">reach</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Step Status */}
      {!canProceed && (
        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <p className="text-sm text-muted-foreground">
            💰 Select a package or configure a custom budget to continue
          </p>
        </div>
      )}
    </div>
  );
}