import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Plus, TrendingUp, Eye, Share2 } from "lucide-react";

interface DashboardProps {
  onCreateNew: () => void;
}

export function Dashboard({ onCreateNew }: DashboardProps) {
  const templates = [
    {
      id: 1,
      name: "Restaurant Menu Special",
      category: "Menu",
      image: "https://images.unsplash.com/photo-1581978392671-1a22cfd638d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcmVzdGF1cmFudCUyMG1lbnV8ZW58MXx8fHwxNzU2NTUzNjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Perfect for highlighting daily specials and new menu items"
    },
    {
      id: 2,
      name: "Pizza Promotion",
      category: "Promotion",
      image: "https://images.unsplash.com/photo-1623398969394-2c02e167498e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHByb21vdGlvbnxlbnwxfHx8fDE3NTY1NTM2MTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Eye-catching design for pizza deals and promotions"
    },
    {
      id: 3,
      name: "Coffee Shop Special",
      category: "Beverage",
      image: "https://images.unsplash.com/photo-1674724610138-23464928987a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBzaG9wJTIwZHJpbmt8ZW58MXx8fHwxNzU2NTUzNjEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Ideal for coffee shops and beverage promotions"
    }
  ];

  const recentCampaigns = [
    { id: 1, name: "Summer Menu Launch", status: "Active", views: 1247, engagement: "8.2%" },
    { id: 2, name: "Pizza Friday Deal", status: "Scheduled", views: 0, engagement: "0%" },
    { id: 3, name: "Coffee Hour Special", status: "Completed", views: 892, engagement: "6.7%" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1>Welcome to F&B Creator</h1>
            <p className="text-muted-foreground">Create stunning social media campaigns for your food & beverage business</p>
          </div>
          <Button onClick={onCreateNew} className="flex items-center space-x-2">
            <Plus size={16} />
            <span>Create New Campaign</span>
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <TrendingUp className="text-primary" size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Campaigns</p>
                <p className="text-2xl font-semibold">12</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Eye className="text-primary" size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Views</p>
                <p className="text-2xl font-semibold">8,421</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Share2 className="text-primary" size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg. Engagement</p>
                <p className="text-2xl font-semibold">7.3%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Templates Section */}
      <div className="mb-8">
        <h2 className="mb-4">F&B Campaign Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {templates.map((template) => (
            <Card key={template.id} className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="aspect-video relative overflow-hidden rounded-t-lg">
                  <ImageWithFallback
                    src={template.image}
                    alt={template.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary">{template.category}</Badge>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="mb-2">{template.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{template.description}</p>
                  <Button onClick={onCreateNew} className="w-full">Use Template</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Campaigns */}
      <div>
        <h2 className="mb-4">Recent Campaigns</h2>
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b">
                  <tr className="text-left">
                    <th className="p-4">Campaign Name</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Views</th>
                    <th className="p-4">Engagement</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentCampaigns.map((campaign) => (
                    <tr key={campaign.id} className="border-b last:border-b-0">
                      <td className="p-4">{campaign.name}</td>
                      <td className="p-4">
                        <Badge variant={campaign.status === 'Active' ? 'default' : campaign.status === 'Scheduled' ? 'secondary' : 'outline'}>
                          {campaign.status}
                        </Badge>
                      </td>
                      <td className="p-4">{campaign.views.toLocaleString()}</td>
                      <td className="p-4">{campaign.engagement}</td>
                      <td className="p-4">
                        <Button variant="ghost" size="sm">Edit</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}