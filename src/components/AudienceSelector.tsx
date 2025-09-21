import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Slider } from "./ui/slider";
import { MapPin, Users, Target, Plus, X, TrendingUp } from "lucide-react";
import { suggestedLocations, foodInterests, lifestyleInterests } from "./constants/audience-data";
import { calculateEstimatedReach } from "./utils/audience-utils";

interface AudienceSelectorProps {
  data: any;
  onUpdate: (section: string, data: any) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
}

export function AudienceSelector({ data, onUpdate, canProceed }: AudienceSelectorProps) {
  const [selectedLocations, setSelectedLocations] = useState<string[]>(data.audience?.locations || []);
  const [locationInput, setLocationInput] = useState("");
  const [demographics, setDemographics] = useState({
    ageRange: [18, 65],
    gender: "all",
    languages: [] as string[]
  });
  const [selectedInterests, setSelectedInterests] = useState<string[]>(data.audience?.interests || []);
  const [customAudiences, setCustomAudiences] = useState<string[]>(data.audience?.customAudiences || []);
  
  // Update parent data when audience changes
  useEffect(() => {
    onUpdate('audience', {
      locations: selectedLocations,
      demographics,
      interests: selectedInterests,
      customAudiences
    });
  }, [selectedLocations, demographics, selectedInterests, customAudiences]);



  const addLocation = (location: string) => {
    if (location && !selectedLocations.includes(location)) {
      setSelectedLocations([...selectedLocations, location]);
      setLocationInput("");
    }
  };

  const removeLocation = (location: string) => {
    setSelectedLocations(selectedLocations.filter(l => l !== location));
  };

  const toggleInterest = (interestId: string) => {
    setSelectedInterests(prev => 
      prev.includes(interestId) 
        ? prev.filter(id => id !== interestId)
        : [...prev, interestId]
    );
  };

  const handleDemographicChange = (key: string, value: any) => {
    setDemographics(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const estimatedReach = calculateEstimatedReach(
    selectedLocations.length,
    selectedInterests.length,
    demographics.ageRange
  );

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2>Target Your Audience</h2>
        <p className="text-muted-foreground">Define who should see your F&B campaign for maximum impact</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Geographic Targeting */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin size={20} />
                <span>Geographic Targeting</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="location-input">Add Locations</Label>
                <div className="flex space-x-2 mt-2">
                  <Input
                    id="location-input"
                    placeholder="Enter city, state, or country"
                    value={locationInput}
                    onChange={(e) => setLocationInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        addLocation(locationInput);
                      }
                    }}
                  />
                  <Button onClick={() => addLocation(locationInput)}>
                    <Plus size={16} />
                  </Button>
                </div>
              </div>

              {/* Selected Locations */}
              <div>
                <Label>Selected Locations ({selectedLocations.length})</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedLocations.map((location) => (
                    <Badge key={location} variant="secondary" className="flex items-center space-x-1">
                      <span>{location}</span>
                      <button onClick={() => removeLocation(location)}>
                        <X size={12} />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Suggested Locations */}
              <div>
                <Label>Suggested Locations</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {suggestedLocations
                    .filter(loc => !selectedLocations.includes(loc))
                    .slice(0, 6)
                    .map((location) => (
                    <Button
                      key={location}
                      variant="outline" 
                      size="sm"
                      onClick={() => addLocation(location)}
                      className="justify-start"
                    >
                      <Plus size={14} className="mr-2" />
                      {location}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Demographics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users size={20} />
                <span>Demographics</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Age Range: {demographics.ageRange[0]} - {demographics.ageRange[1]} years</Label>
                <Slider
                  min={13}
                  max={75}
                  step={1}
                  value={demographics.ageRange}
                  onValueChange={(value) => handleDemographicChange('ageRange', value)}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="gender">Gender</Label>
                <Select value={demographics.gender} onValueChange={(value) => handleDemographicChange('gender', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="non-binary">Non-binary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Interests */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target size={20} />
                <span>Interests & Behaviors</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Food & Beverage Interests</Label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {foodInterests.map((interest) => (
                    <div key={interest.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={interest.id}
                        checked={selectedInterests.includes(interest.id)}
                        onCheckedChange={() => toggleInterest(interest.id)}
                      />
                      <Label htmlFor={interest.id} className="flex items-center space-x-2 cursor-pointer">
                        <span>{typeof interest.icon === 'string' ? interest.icon : <interest.icon size={16} />}</span>
                        <span>{interest.label}</span>
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <Label>Lifestyle Interests</Label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {lifestyleInterests.map((interest) => (
                    <div key={interest.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={interest.id}
                        checked={selectedInterests.includes(interest.id)}
                        onCheckedChange={() => toggleInterest(interest.id)}
                      />
                      <Label htmlFor={interest.id} className="flex items-center space-x-2 cursor-pointer">
                        <span>{interest.icon}</span>
                        <span>{interest.label}</span>
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Audience Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp size={20} />
                <span>Audience Summary</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-primary/5 rounded-lg">
                <p className="text-2xl font-bold text-primary">{estimatedReach.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Estimated Reach</p>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Locations:</span>
                  <span className="text-sm font-medium">{selectedLocations.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Age Range:</span>
                  <span className="text-sm font-medium">{demographics.ageRange[0]}-{demographics.ageRange[1]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Interests:</span>
                  <span className="text-sm font-medium">{selectedInterests.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Gender:</span>
                  <span className="text-sm font-medium capitalize">{demographics.gender}</span>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wide text-muted-foreground">Optimization Tips</Label>
                <div className="space-y-2 text-sm">
                  {selectedLocations.length === 0 && (
                    <div className="flex items-start space-x-2 text-amber-600">
                      <span>⚠️</span>
                      <span>Add at least one location to target your ads</span>
                    </div>
                  )}
                  {selectedInterests.length === 0 && (
                    <div className="flex items-start space-x-2 text-blue-600">
                      <span>💡</span>
                      <span>Add interests to reach more relevant users</span>
                    </div>
                  )}
                  {selectedInterests.length > 0 && selectedLocations.length > 0 && (
                    <div className="flex items-start space-x-2 text-green-600">
                      <span>✅</span>
                      <span>Your audience targeting looks great!</span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Custom Audiences */}
          <Card>
            <CardHeader>
              <CardTitle>Custom Audiences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Advanced targeting options (coming soon)
              </p>
              <div className="space-y-2">
                <div className="p-3 border rounded-lg opacity-50">
                  <p className="text-sm font-medium">Website Visitors</p>
                  <p className="text-xs text-muted-foreground">People who visited your website</p>
                </div>
                <div className="p-3 border rounded-lg opacity-50">
                  <p className="text-sm font-medium">Email Subscribers</p>
                  <p className="text-xs text-muted-foreground">Your email list contacts</p>
                </div>
                <div className="p-3 border rounded-lg opacity-50">
                  <p className="text-sm font-medium">Lookalike Audience</p>
                  <p className="text-xs text-muted-foreground">Similar to your best customers</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Step Status */}
      {!canProceed && (
        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <p className="text-sm text-muted-foreground">
            📍 Add at least one location to continue to campaign review
          </p>
        </div>
      )}
    </div>
  );
}