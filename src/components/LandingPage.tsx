import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { 
  ChefHat, 
  Palette, 
  Zap, 
  TrendingUp, 
  Users, 
  Star, 
  Check, 
  ArrowRight,
  Play,
  Instagram,
  Facebook,
  Twitter,
  Smartphone,
  Monitor,
  BarChart3
} from "lucide-react";

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: ChefHat,
      title: "F&B Specialized",
      description: "Templates and tools designed specifically for restaurants, cafes, and food businesses"
    },
    {
      icon: Palette,
      title: "Professional Design",
      description: "Create stunning visuals with drag-and-drop text overlays and customizable elements"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Go from concept to campaign in minutes, not hours"
    },
    {
      icon: TrendingUp,
      title: "Boost Engagement",
      description: "Proven templates that drive more likes, shares, and customers"
    },
    {
      icon: Users,
      title: "Multi-Platform",
      description: "Optimize for Instagram, Facebook, Twitter, and more social platforms"
    },
    {
      icon: BarChart3,
      title: "Track Performance",
      description: "Monitor campaign success with built-in analytics and insights"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Owner, Bamboo Bistro",
      image: "https://images.unsplash.com/photo-1659354219145-dedd2324698e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwcmVzdGF1cmFudCUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzU2ODEyNzgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      quote: "F&B Creator transformed our social media presence. Our engagement increased by 300% in just 2 months!"
    },
    {
      name: "Marcus Rodriguez",
      role: "Marketing Manager, Pizza Palace",
      image: "https://images.unsplash.com/photo-1659354219145-dedd2324698e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwcmVzdGF1cmFudCUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzU2ODEyNzgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      quote: "The templates are perfect for our promotional campaigns. We've seen a 40% increase in online orders."
    },
    {
      name: "Emily Watson",
      role: "Cafe Owner, Brew & Beans",
      image: "https://images.unsplash.com/photo-1659354219145-dedd2324698e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwcmVzdGF1cmFudCUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzU2ODEyNzgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      quote: "Creating professional-looking posts has never been easier. Our customers love the consistent branding!"
    }
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "20%",
      period: "of ad spend",
      description: "Perfect for small cafes and food trucks",
      features: [
        "No upfront costs",
        "Basic templates",
        "Standard export quality",
        "Email support",
        "Performance tracking"
      ],
      popular: false
    },
    {
      name: "Professional",
      price: "20%",
      period: "of ad spend",
      description: "Ideal for restaurants and food chains",
      features: [
        "No upfront costs",
        "Premium templates",
        "HD export quality",
        "Priority support",
        "Advanced analytics",
        "Brand customization",
        "Multi-location support"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "20%",
      period: "of ad spend",
      description: "For large restaurant groups and agencies",
      features: [
        "No upfront costs",
        "Everything in Professional",
        "White-label solution",
        "API access",
        "Dedicated account manager",
        "Custom integrations",
        "Volume discounts available"
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <ChefHat className="text-primary" size={32} />
              <h1 className="text-xl font-semibold text-primary">F&B Creator</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost">Features</Button>
              <Button variant="ghost">Pricing</Button>
              <Button variant="ghost">About</Button>
              <Button onClick={onGetStarted}>Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-24 lg:py-32 bg-gradient-to-br from-primary/5 via-background to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  🚀 Now with AI-powered templates
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Create Stunning
                  <span className="text-primary"> F&B Campaigns</span>
                  in Minutes
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg">
                  Transform your food & beverage business with professional social media campaigns. 
                  No design skills required.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={onGetStarted} className="text-lg px-8">
                  Start Creating Free
                  <ArrowRight className="ml-2" size={20} />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8">
                  <Play className="mr-2" size={20} />
                  Watch Demo
                </Button>
              </div>
              
              <div className="flex items-center space-x-8 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Star className="text-primary" size={16} />
                  <span>4.9/5 rating</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="text-primary" size={16} />
                  <span>10,000+ restaurants</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative aspect-[4/3] max-w-2xl mx-auto">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1708978102062-482f0a2b841b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwbWFya2V0aW5nJTIwY2FtcGFpZ258ZW58MXx8fHwxNzU2ODEyNzc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="F&B Creator Dashboard"
                  className="w-full h-full object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute -top-6 -right-6 bg-primary text-primary-foreground px-6 py-3 rounded-full text-base font-medium shadow-lg">
                  🔥 Trending
                </div>
                <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-xl border">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="text-accent" size={24} />
                    <span className="font-medium">+145% Engagement</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional tools designed specifically for food & beverage businesses
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="p-0 space-y-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon className="text-primary" size={24} />
                    </div>
                    <h3 className="text-xl font-semibold">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Platform Integration */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Optimized for Every Platform
            </h2>
            <p className="text-xl text-muted-foreground">
              Create campaigns that look perfect everywhere your customers are
            </p>
          </div>
          
          <div className="flex justify-center items-center space-x-12 mb-12">
            <div className="flex items-center space-x-3 text-muted-foreground">
              <Instagram size={32} />
              <span className="text-lg">Instagram</span>
            </div>
            <div className="flex items-center space-x-3 text-muted-foreground">
              <Facebook size={32} />
              <span className="text-lg">Facebook</span>
            </div>
            <div className="flex items-center space-x-3 text-muted-foreground">
              <Twitter size={32} />
              <span className="text-lg">Twitter</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1526383426426-c1716158d22a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwc29jaWFsJTIwbWVkaWElMjBkZXNpZ258ZW58MXx8fHwxNzU2ODEyNzc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Multi-platform optimization"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold">Perfect for Mobile & Desktop</h3>
              <p className="text-lg text-muted-foreground">
                Our intelligent resizing ensures your campaigns look stunning on every device and platform.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Smartphone className="text-primary" size={20} />
                  <span>Mobile-optimized designs</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Monitor className="text-primary" size={20} />
                  <span>Desktop-ready formats</span>
                </div>
                <div className="flex items-center space-x-3">
                  <BarChart3 className="text-primary" size={20} />
                  <span>Platform-specific analytics</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Loved by Food Businesses Worldwide
            </h2>
            <p className="text-xl text-muted-foreground">
              See what our customers say about F&B Creator
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="p-0 space-y-4">
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="text-yellow-400 fill-current" size={16} />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <ChefHat className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Performance-Based Pricing
            </h2>
            <p className="text-xl text-muted-foreground">
              Pay only when your campaigns perform - 20% commission on ad spend
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card key={index} className={`relative p-6 ${plan.popular ? 'ring-2 ring-primary' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                  </div>
                )}
                <CardContent className="p-0 space-y-6">
                  <div className="text-center">
                    <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                    <div className="mb-2">
                      <span className="text-3xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground">/{plan.period}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </div>
                  
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <Check className="text-primary" size={16} />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className="w-full" 
                    variant={plan.popular ? "default" : "outline"}
                    onClick={onGetStarted}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Transform Your F&B Marketing?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of food businesses creating stunning campaigns with F&B Creator
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" onClick={onGetStarted} className="text-lg px-8">
              Start Your Free Trial
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <ChefHat className="text-primary" size={24} />
                <span className="font-bold">F&B Creator</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Professional social media campaigns for food & beverage businesses.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Features</li>
                <li>Templates</li>
                <li>Pricing</li>
                <li>API</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Status</li>
                <li>Community</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>About</li>
                <li>Blog</li>
                <li>Careers</li>
                <li>Privacy</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            © 2025 F&B Creator. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}