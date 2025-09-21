import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Search, Filter, Edit, Trash2, Copy, Share2, BarChart3 } from "lucide-react";

interface Campaign {
  id: number;
  name: string;
  status: 'Active' | 'Scheduled' | 'Completed' | 'Draft';
  category: 'Menu' | 'Promotion' | 'Beverage' | 'Event';
  image: string;
  views: number;
  engagement: string;
  createdDate: string;
  platform: string[];
}

export function CampaignManager() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const campaigns: Campaign[] = [
    {
      id: 1,
      name: "Summer Menu Launch",
      status: "Active",
      category: "Menu",
      image: "https://images.unsplash.com/photo-1581978392671-1a22cfd638d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcmVzdGF1cmFudCUyMG1lbnV8ZW58MXx8fHwxNzU2NTUzNjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      views: 1247,
      engagement: "8.2%",
      createdDate: "2025-01-15",
      platform: ["Instagram", "Facebook"]
    },
    {
      id: 2,
      name: "Pizza Friday Deal",
      status: "Scheduled",
      category: "Promotion",
      image: "https://images.unsplash.com/photo-1623398969394-2c02e167498e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHByb21vdGlvbnxlbnwxfHx8fDE3NTY1NTM2MTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      views: 0,
      engagement: "0%",
      createdDate: "2025-01-20",
      platform: ["Instagram", "Twitter"]
    },
    {
      id: 3,
      name: "Coffee Hour Special",
      status: "Completed",
      category: "Beverage",
      image: "https://images.unsplash.com/photo-1674724610138-23464928987a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBzaG9wJTIwZHJpbmt8ZW58MXx8fHwxNzU2NTUzNjEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      views: 892,
      engagement: "6.7%",
      createdDate: "2025-01-10",
      platform: ["Facebook", "LinkedIn"]
    },
    {
      id: 4,
      name: "Weekend Brunch Menu",
      status: "Draft",
      category: "Menu",
      image: "https://images.unsplash.com/photo-1581978392671-1a22cfd638d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcmVzdGF1cmFudCUyMG1lbnV8ZW58MXx8fHwxNzU2NTUzNjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      views: 0,
      engagement: "0%",
      createdDate: "2025-01-25",
      platform: ["Instagram"]
    },
    {
      id: 5,
      name: "Valentine's Day Special",
      status: "Scheduled",
      category: "Event",
      image: "https://images.unsplash.com/photo-1623398969394-2c02e167498e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHByb21vdGlvbnxlbnwxfHx8fDE3NTY1NTM2MTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      views: 0,
      engagement: "0%",
      createdDate: "2025-01-28",
      platform: ["Instagram", "Facebook", "Twitter"]
    }
  ];

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || campaign.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesCategory = categoryFilter === "all" || campaign.category.toLowerCase() === categoryFilter.toLowerCase();
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'default';
      case 'Scheduled': return 'secondary';
      case 'Completed': return 'outline';
      case 'Draft': return 'destructive';
      default: return 'secondary';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Menu': return 'bg-blue-100 text-blue-800';
      case 'Promotion': return 'bg-green-100 text-green-800';
      case 'Beverage': return 'bg-orange-100 text-orange-800';
      case 'Event': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1>Campaign Manager</h1>
          <p className="text-muted-foreground">Manage all your F&B social media campaigns</p>
        </div>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
                <Input
                  placeholder="Search campaigns..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="menu">Menu</SelectItem>
                  <SelectItem value="promotion">Promotion</SelectItem>
                  <SelectItem value="beverage">Beverage</SelectItem>
                  <SelectItem value="event">Event</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Campaigns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCampaigns.map((campaign) => (
          <Card key={campaign.id} className="overflow-hidden">
            <div className="aspect-video relative">
              <ImageWithFallback
                src={campaign.image}
                alt={campaign.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2">
                <Badge variant={getStatusColor(campaign.status) as any}>
                  {campaign.status}
                </Badge>
              </div>
              <div className="absolute top-2 right-2">
                <Badge className={getCategoryColor(campaign.category)}>
                  {campaign.category}
                </Badge>
              </div>
            </div>
            
            <CardContent className="p-4">
              <h3 className="mb-2 truncate">{campaign.name}</h3>
              
              <div className="flex justify-between text-sm text-muted-foreground mb-3">
                <span>Views: {campaign.views.toLocaleString()}</span>
                <span>Engagement: {campaign.engagement}</span>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-3">
                {campaign.platform.map((platform) => (
                  <Badge key={platform} variant="outline" className="text-xs">
                    {platform}
                  </Badge>
                ))}
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">
                  Created: {new Date(campaign.createdDate).toLocaleDateString()}
                </span>
                
                <div className="flex space-x-1">
                  <Button variant="ghost" size="sm">
                    <Edit size={14} />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Copy size={14} />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Share2 size={14} />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <BarChart3 size={14} />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-destructive">
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCampaigns.length === 0 && (
        <div className="text-center py-12">
          <h3 className="mb-2">No campaigns found</h3>
          <p className="text-muted-foreground">Try adjusting your search criteria or create a new campaign.</p>
        </div>
      )}
    </div>
  );
}