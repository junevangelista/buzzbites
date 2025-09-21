import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Settings as SettingsIcon,
  Plus,
  CheckCircle,
  AlertCircle,
  Users,
  Bell,
  Palette,
  User,
  CreditCard,
  Download
} from "lucide-react";
import { socialPlatforms } from "./constants/platform-data";

export function Settings() {
  const [platforms, setPlatforms] = useState(socialPlatforms);

  const [settings, setSettings] = useState({
    autoPublish: false,
    emailNotifications: true,
    pushNotifications: false,
    analyticsReports: true,
    darkMode: false,
    businessName: "My F&B Business",
    businessType: "restaurant",
    timezone: "UTC",
    currency: "USD"
  });

  const handleConnect = (platformId: string) => {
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

  const updateSetting = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const connectedCount = platforms.filter(p => p.connected).length;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <SettingsIcon className="text-primary" size={32} />
          <div>
            <h1>Settings</h1>
            <p className="text-muted-foreground">Manage your account, integrations, and preferences</p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="social" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="social">Social Media</TabsTrigger>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>

        {/* Social Media Integration */}
        <TabsContent value="social" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2>Social Media Integrations</h2>
              <p className="text-muted-foreground">Connect your social media accounts to publish campaigns directly</p>
            </div>
            <Badge variant="outline" className="flex items-center space-x-2">
              <Users size={14} />
              <span>{connectedCount} platform{connectedCount !== 1 ? 's' : ''} connected</span>
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                            Disconnect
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

          {/* Publishing Settings */}
          {connectedCount > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Publishing Settings</CardTitle>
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
                    checked={settings.autoPublish}
                    onCheckedChange={(checked) => updateSetting('autoPublish', checked)}
                  />
                </div>
                
                {settings.autoPublish && (
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <AlertCircle size={16} className="text-amber-500 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium">Auto-publish is enabled</p>
                        <p className="text-muted-foreground">
                          Your campaigns will be posted immediately to connected platforms.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Account Settings */}
        <TabsContent value="account" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User size={20} />
                <span>Business Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="business-name">Business Name</Label>
                  <Input 
                    id="business-name"
                    value={settings.businessName}
                    onChange={(e) => updateSetting('businessName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="business-type">Business Type</Label>
                  <Select value={settings.businessType} onValueChange={(value) => updateSetting('businessType', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="restaurant">Restaurant</SelectItem>
                      <SelectItem value="cafe">Cafe</SelectItem>
                      <SelectItem value="bakery">Bakery</SelectItem>
                      <SelectItem value="food-truck">Food Truck</SelectItem>
                      <SelectItem value="bar">Bar/Pub</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select value={settings.timezone} onValueChange={(value) => updateSetting('timezone', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UTC">UTC</SelectItem>
                      <SelectItem value="EST">EST</SelectItem>
                      <SelectItem value="PST">PST</SelectItem>
                      <SelectItem value="GMT">GMT</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Select value={settings.currency} onValueChange={(value) => updateSetting('currency', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD ($)</SelectItem>
                      <SelectItem value="EUR">EUR (€)</SelectItem>
                      <SelectItem value="GBP">GBP (£)</SelectItem>
                      <SelectItem value="CAD">CAD ($)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell size={20} />
                <span>Notification Preferences</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive campaign updates and analytics reports via email
                  </p>
                </div>
                <Switch 
                  checked={settings.emailNotifications}
                  onCheckedChange={(checked) => updateSetting('emailNotifications', checked)}
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Push Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Get notified about campaign performance in real-time
                  </p>
                </div>
                <Switch 
                  checked={settings.pushNotifications}
                  onCheckedChange={(checked) => updateSetting('pushNotifications', checked)}
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Weekly Analytics Reports</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive weekly performance summaries
                  </p>
                </div>
                <Switch 
                  checked={settings.analyticsReports}
                  onCheckedChange={(checked) => updateSetting('analyticsReports', checked)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance */}
        <TabsContent value="appearance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Palette size={20} />
                <span>Appearance</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Dark Mode</Label>
                  <p className="text-sm text-muted-foreground">
                    Switch to dark theme for better low-light usage
                  </p>
                </div>
                <Switch 
                  checked={settings.darkMode}
                  onCheckedChange={(checked) => updateSetting('darkMode', checked)}
                />
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <Label>Theme Preview</Label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg bg-background">
                    <div className="space-y-2">
                      <div className="h-3 bg-primary rounded w-3/4"></div>
                      <div className="h-2 bg-muted rounded w-1/2"></div>
                      <div className="h-2 bg-muted rounded w-2/3"></div>
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg bg-card">
                    <div className="space-y-2">
                      <div className="h-3 bg-secondary rounded w-3/4"></div>
                      <div className="h-2 bg-muted rounded w-1/2"></div>
                      <div className="h-2 bg-muted rounded w-2/3"></div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Billing */}
        <TabsContent value="billing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard size={20} />
                <span>Billing & Subscription</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Free Plan</h3>
                    <p className="text-sm text-muted-foreground">5 campaigns per month</p>
                  </div>
                  <Badge variant="secondary">Current Plan</Badge>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <h4 className="font-medium">Upgrade Options</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium">Professional</h4>
                    <p className="text-2xl font-bold">$29<span className="text-base font-normal text-muted-foreground">/month</span></p>
                    <p className="text-sm text-muted-foreground mb-3">Unlimited campaigns</p>
                    <Button className="w-full">Upgrade</Button>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium">Enterprise</h4>
                    <p className="text-2xl font-bold">$99<span className="text-base font-normal text-muted-foreground">/month</span></p>
                    <p className="text-sm text-muted-foreground mb-3">Everything + API access</p>
                    <Button variant="outline" className="w-full">Contact Sales</Button>
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Export Data</h4>
                  <p className="text-sm text-muted-foreground">Download your campaign data and analytics</p>
                </div>
                <Button variant="outline">
                  <Download size={16} className="mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}