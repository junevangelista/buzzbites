import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Separator } from "./ui/separator";
import { Switch } from "./ui/switch";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Eye, Users, MapPin, Target, Share2, CheckCircle, TrendingUp, Edit, AlertCircle } from "lucide-react";
import { publishingPlatforms } from "./constants/platform-data";
import { calculateEstimatedReach, calculateCampaignMetrics } from "./utils/audience-utils";

interface CampaignReviewProps {
  data: any;
  onUpdate: (section: string, data: any) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
}

export function CampaignReview({ data, onUpdate }: CampaignReviewProps) {
  const [campaignName, setCampaignName] = useState(data.campaign?.name || "");
  const [autoPublish, setAutoPublish] = useState(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['facebook', 'instagram']);
  
  // Get budget and duration from selected package
  const budget = data.package?.finalBudget || 0;
  const duration = data.package?.finalDuration || 0;

  // Update parent data when campaign settings change
  useEffect(() => {
    onUpdate('campaign', {
      name: campaignName,
      budget,
      duration
    });
  }, [campaignName]);



  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(platformId) 
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  const estimatedReach = calculateEstimatedReach(
    data.audience?.locations?.length || 0,
    data.audience?.interests?.length || 0,
    data.audience?.demographics?.ageRange || [18, 65]
  );

  const { costPerDay, estimatedClicks, estimatedImpressions } = calculateCampaignMetrics(budget, duration);

  const handlePublish = () => {
    // In a real app, this would send the campaign to the advertising platform
    alert(`Campaign "${campaignName}" has been published to ${selectedPlatforms.join(', ')}!`);
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2>Review & Publish</h2>
        <p className="text-muted-foreground">Review your campaign details and publish to your selected platforms</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Campaign Preview */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye size={20} />
                <span>Campaign Preview</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {data.design?.baseImage ? (
                <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
                  <ImageWithFallback
                    src={data.design.baseImage}
                    alt="Campaign preview"
                    className="w-full h-full object-cover"
                  />
                  {data.design.textOverlays?.map((overlay: any) => (
                    <div
                      key={overlay.id}
                      className="absolute"
                      style={{
                        left: overlay.x,
                        top: overlay.y,
                        fontSize: overlay.fontSize,
                        color: overlay.color,
                        fontFamily: overlay.fontFamily,
                        fontWeight: overlay.fontWeight,
                        textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                      }}
                    >
                      {overlay.text}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <p className="text-muted-foreground">No design preview available</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Campaign Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Edit size={20} />
                <span>Campaign Settings</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="campaign-name">Campaign Name</Label>
                <Input
                  id="campaign-name"
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                  placeholder="Enter campaign name"
                />
              </div>

              {/* Package Summary */}
              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="font-medium mb-3">Selected Package</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label>Package Type</Label>
                    <p className="font-medium">
                      {data.package?.isCustom ? 'Custom Package' : data.package?.selectedPackage?.name || 'None'}
                    </p>
                  </div>
                  <div>
                    <Label>Total Budget</Label>
                    <p className="font-medium">${budget * duration}</p>
                  </div>
                  <div>
                    <Label>Daily Budget</Label>
                    <p className="font-medium">${budget}</p>
                  </div>
                  <div>
                    <Label>Duration</Label>
                    <p className="font-medium">{duration} days</p>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <Label>Publishing Platforms</Label>
                <div className="grid grid-cols-3 gap-3 mt-2">
                  {publishingPlatforms.map((platform) => {
                    const Icon = platform.icon;
                    const isSelected = selectedPlatforms.includes(platform.id);
                    
                    return (
                      <Button
                        key={platform.id}
                        variant={isSelected ? "default" : "outline"}
                        className="h-auto p-4 flex flex-col items-center space-y-2"
                        onClick={() => togglePlatform(platform.id)}
                        style={isSelected ? { backgroundColor: platform.color } : {}}
                      >
                        <Icon size={20} />
                        <span className="text-xs">{platform.name}</span>
                      </Button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto-publish</Label>
                  <p className="text-sm text-muted-foreground">Publish immediately after review</p>
                </div>
                <Switch checked={autoPublish} onCheckedChange={setAutoPublish} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Campaign Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp size={20} />
                <span>Performance Estimates</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-primary/5 rounded-lg">
                <p className="text-2xl font-bold text-primary">${budget * duration}</p>
                <p className="text-sm text-muted-foreground">Total Budget</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <p className="text-lg font-semibold">{estimatedReach.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Est. Reach</p>
                </div>
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <p className="text-lg font-semibold">{estimatedImpressions.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Est. Impressions</p>
                </div>
              </div>

              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <p className="text-lg font-semibold">{estimatedClicks.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Est. Clicks</p>
              </div>

              <Separator />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cost per day:</span>
                  <span className="font-medium">${costPerDay.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration:</span>
                  <span className="font-medium">{duration} days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Platforms:</span>
                  <span className="font-medium">{selectedPlatforms.length}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Audience Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users size={20} />
                <span>Target Audience</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin size={16} className="text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Locations</p>
                  <p className="text-xs text-muted-foreground">
                    {data.audience?.locations?.slice(0, 2).join(', ')}
                    {data.audience?.locations?.length > 2 && ` +${data.audience.locations.length - 2} more`}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Users size={16} className="text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Demographics</p>
                  <p className="text-xs text-muted-foreground">
                    Ages {data.audience?.demographics?.ageRange?.[0]}-{data.audience?.demographics?.ageRange?.[1]}, {data.audience?.demographics?.gender}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Target size={16} className="text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Interests</p>
                  <p className="text-xs text-muted-foreground">
                    {data.audience?.interests?.length || 0} selected
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Package Features */}
          {data.package?.selectedPackage && !data.package?.isCustom && (
            <Card>
              <CardHeader>
                <CardTitle>Package Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {data.package.selectedPackage.features.map((feature: string, index: number) => (
                    <div key={index} className="flex items-center space-x-2 text-sm">
                      <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Publish Button */}
          <Card>
            <CardContent className="p-4">
              {!campaignName ? (
                <div className="text-center space-y-3">
                  <AlertCircle className="mx-auto text-amber-500" size={24} />
                  <p className="text-sm text-muted-foreground">Enter a campaign name to publish</p>
                </div>
              ) : selectedPlatforms.length === 0 ? (
                <div className="text-center space-y-3">
                  <AlertCircle className="mx-auto text-amber-500" size={24} />
                  <p className="text-sm text-muted-foreground">Select at least one platform to publish</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="text-center">
                    <CheckCircle className="mx-auto text-green-500 mb-2" size={24} />
                    <p className="text-sm text-muted-foreground">Ready to publish!</p>
                  </div>
                  <Button onClick={handlePublish} className="w-full">
                    <Share2 size={16} className="mr-2" />
                    {autoPublish ? "Publish Now" : "Schedule Campaign"}
                  </Button>
                  {!autoPublish && (
                    <p className="text-xs text-center text-muted-foreground">
                      Campaign will be saved as draft for review
                    </p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}