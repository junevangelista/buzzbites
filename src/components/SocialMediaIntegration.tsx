import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Plus, CheckCircle, AlertCircle, ExternalLink, Settings, Users, BarChart3 } from "lucide-react";
import { socialPlatforms } from "./constants/platform-data";

interface SocialMediaIntegrationProps {
  onContinue: () => void;
  onSkip: () => void;
}

export function SocialMediaIntegration({ onContinue, onSkip }: SocialMediaIntegrationProps) {
  const [platforms, setPlatforms] = useState(socialPlatforms);

  const [autoPublish, setAutoPublish] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleConnect = (platformId: string) => {
    // Simulate connection process
    setPlatforms(prev => prev.map(platform => 
      platform.id === platformId 
        ? { ...platform, connected: true, followers: getRandomFollowers() }
        : platform
    ));
  };

  const handleDisconnect = (platformId: string) => {
    setPlatforms(prev => prev.map(platform => 
      platform.id === platformId 
        ? { ...platform, connected: false, followers: undefined }
        : platform
    ));
  };

  const getRandomFollowers = () => {
    const counts = ["1.2K", "3.5K", "890", "2.1K", "5.7K"];
    return counts[Math.floor(Math.random() * counts.length)];
  };

  const connectedCount = platforms.filter(p => p.connected).length;
  const hasConnections = connectedCount > 0;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold">Connect Your Social Media</h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Connect your social media accounts to publish your campaigns directly. 
          You can always add more platforms later or skip this step entirely.
        </p>
        <div className="flex items-center justify-center space-x-4">
          <Badge variant="secondary" className="flex items-center space-x-2">
            <CheckCircle size={14} />
            <span>Optional step</span>
          </Badge>
          <Badge variant="outline" className="flex items-center space-x-2">
            <Users size={14} />
            <span>{connectedCount} platform{connectedCount !== 1 ? 's' : ''} connected</span>
          </Badge>
        </div>
      </div>

      {/* Platform Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {platforms.map((platform) => {
          const Icon = platform.icon;
          return (
            <Card key={platform.id} className="relative">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-white"
                      style={{ backgroundColor: platform.color }}
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{platform.name}</CardTitle>
                      {platform.connected && platform.followers && (
                        <p className="text-sm text-muted-foreground">
                          {platform.followers} followers
                        </p>
                      )}
                    </div>
                  </div>
                  {platform.connected ? (
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                      <CheckCircle size={12} className="mr-1" />
                      Connected
                    </Badge>
                  ) : (
                    <Badge variant="outline">
                      Not connected
                    </Badge>
                  )}
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {platform.description}
                </p>
                
                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Features
                  </Label>
                  <ul className="space-y-1">
                    {platform.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-2">
                  {platform.connected ? (
                    <div className="space-y-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full"
                        onClick={() => handleDisconnect(platform.id)}
                      >
                        <Settings size={14} className="mr-2" />
                        Manage Connection
                      </Button>
                    </div>
                  ) : (
                    <Button 
                      className="w-full"
                      onClick={() => handleConnect(platform.id)}
                      style={{ backgroundColor: platform.color }}
                    >
                      <Plus size={14} className="mr-2" />
                      Connect {platform.name}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Advanced Settings */}
      {hasConnections && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Settings size={20} />
              <span>Publishing Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Auto-publish campaigns</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically publish to connected platforms when you create a campaign
                </p>
              </div>
              <Switch 
                checked={autoPublish}
                onCheckedChange={setAutoPublish}
              />
            </div>
            
            {autoPublish && (
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertCircle size={16} className="text-amber-500 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium">Auto-publish is enabled</p>
                    <p className="text-muted-foreground">
                      Your campaigns will be posted immediately to connected platforms. 
                      You can always review and edit before publishing.
                    </p>
                  </div>
                </div>
              </div>
            )}
            
            <Button 
              variant="outline" 
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="w-full"
            >
              {showAdvanced ? "Hide" : "Show"} Advanced Settings
            </Button>
            
            {showAdvanced && (
              <div className="space-y-4 p-4 border rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Default posting time</Label>
                    <p className="text-sm text-muted-foreground">Coming soon</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Analytics integration</Label>
                    <p className="text-sm text-muted-foreground">Coming soon</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex justify-between items-center pt-6 border-t">
        <Button variant="ghost" onClick={onSkip}>
          {hasConnections ? "Continue without more connections" : "Skip for now"}
        </Button>
        
        <div className="flex space-x-3">
          {hasConnections && (
            <Button variant="outline" className="flex items-center space-x-2">
              <BarChart3 size={16} />
              <span>View Analytics</span>
              <ExternalLink size={14} />
            </Button>
          )}
          <Button onClick={onContinue}>
            {hasConnections ? "Continue to Campaign Creation" : "I'll connect later"}
          </Button>
        </div>
      </div>
    </div>
  );
}