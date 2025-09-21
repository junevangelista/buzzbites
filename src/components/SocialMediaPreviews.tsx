import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { 
  Facebook, 
  Instagram, 
  Heart, 
  MessageCircle, 
  Share, 
  MoreHorizontal,
  Bookmark,
  Send,
  Music,
  Play
} from "lucide-react";

interface TextOverlay {
  id: string;
  text: string;
  x: number;
  y: number;
  fontSize: number;
  color: string;
  fontFamily: string;
  fontWeight: string;
  isSelected: boolean;
}

interface SocialMediaPreviewsProps {
  baseImage: string | null;
  textOverlays: TextOverlay[];
}

export function SocialMediaPreviews({ baseImage, textOverlays }: SocialMediaPreviewsProps) {
  const [activeTab, setActiveTab] = useState("facebook");

  const renderTextOverlays = (containerWidth: number, containerHeight: number) => {
    if (!textOverlays.length) return null;
    
    return textOverlays.map((overlay) => (
      <div
        key={overlay.id}
        className="absolute select-none pointer-events-none"
        style={{
          left: (overlay.x / 400) * containerWidth, // Scale from original canvas size
          top: (overlay.y / 225) * containerHeight, // Scale from original canvas size
          fontSize: (overlay.fontSize / 400) * containerWidth * 0.1, // Scale font size
          color: overlay.color,
          fontFamily: overlay.fontFamily,
          fontWeight: overlay.fontWeight,
          textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
        }}
      >
        {overlay.text}
      </div>
    ));
  };

  const FacebookPreview = () => (
    <div className="bg-white rounded-lg shadow-lg max-w-sm mx-auto">
      {/* Facebook Post Header */}
      <div className="p-3 flex items-center space-x-3 border-b">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
          <span className="text-white font-semibold text-sm">FB</span>
        </div>
        <div className="flex-1">
          <p className="font-semibold text-sm">Your Restaurant Name</p>
          <p className="text-xs text-gray-500">2 hours ago · 📍</p>
        </div>
        <MoreHorizontal size={20} className="text-gray-400" />
      </div>
      
      {/* Post Content */}
      <div className="p-3">
        <p className="text-sm mb-3">Check out our latest delicious creation! 🍔✨ #FoodieLife #Delicious</p>
      </div>
      
      {/* Image */}
      <div className="relative">
        {baseImage ? (
          <div className="relative aspect-video bg-gray-100">
            <ImageWithFallback
              src={baseImage}
              alt="Facebook post preview"
              className="w-full h-full object-cover"
            />
            {renderTextOverlays(400, 225)}
          </div>
        ) : (
          <div className="aspect-video bg-gray-200 flex items-center justify-center">
            <p className="text-gray-400 text-sm">Upload image to preview</p>
          </div>
        )}
      </div>
      
      {/* Engagement Stats */}
      <div className="px-3 py-2 border-b">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <div className="flex -space-x-1">
              <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">👍</span>
              </div>
              <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">❤️</span>
              </div>
            </div>
            <span>142 reactions</span>
          </div>
          <span>23 comments · 12 shares</span>
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="p-2 flex justify-around border-b">
        <Button variant="ghost" size="sm" className="flex-1 text-gray-600">
          <Heart size={16} className="mr-2" />
          Like
        </Button>
        <Button variant="ghost" size="sm" className="flex-1 text-gray-600">
          <MessageCircle size={16} className="mr-2" />
          Comment
        </Button>
        <Button variant="ghost" size="sm" className="flex-1 text-gray-600">
          <Share size={16} className="mr-2" />
          Share
        </Button>
      </div>
    </div>
  );

  const InstagramPreview = () => (
    <div className="bg-white rounded-lg shadow-lg max-w-sm mx-auto">
      {/* Instagram Post Header */}
      <div className="p-3 flex items-center space-x-3">
        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-full p-0.5">
          <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
            <span className="text-xs font-semibold">IG</span>
          </div>
        </div>
        <div className="flex-1">
          <p className="font-semibold text-sm">your_restaurant</p>
          <p className="text-xs text-gray-500">Sponsored</p>
        </div>
        <MoreHorizontal size={20} className="text-gray-700" />
      </div>
      
      {/* Image */}
      <div className="relative">
        {baseImage ? (
          <div className="relative aspect-square bg-gray-100">
            <ImageWithFallback
              src={baseImage}
              alt="Instagram post preview"
              className="w-full h-full object-cover"
            />
            {renderTextOverlays(400, 400)}
          </div>
        ) : (
          <div className="aspect-square bg-gray-200 flex items-center justify-center">
            <p className="text-gray-400 text-sm">Upload image to preview</p>
          </div>
        )}
      </div>
      
      {/* Action Buttons */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <Heart size={20} />
            <MessageCircle size={20} />
            <Send size={20} />
          </div>
          <Bookmark size={20} />
        </div>
        
        {/* Likes */}
        <p className="font-semibold text-sm mb-1">286 likes</p>
        
        {/* Caption */}
        <div className="text-sm">
          <span className="font-semibold mr-2">your_restaurant</span>
          <span>Fresh ingredients, amazing flavors! Come taste the difference 🍽️✨ #FreshFood #LocalEats</span>
        </div>
        
        {/* Comments Preview */}
        <p className="text-gray-500 text-sm mt-1">View all 23 comments</p>
        <p className="text-xs text-gray-400 mt-1">2 HOURS AGO</p>
      </div>
    </div>
  );

  const TikTokPreview = () => (
    <div className="bg-black rounded-lg shadow-lg max-w-xs mx-auto relative overflow-hidden">
      {/* TikTok Video */}
      <div className="relative">
        {baseImage ? (
          <div className="relative aspect-[9/16] bg-gray-900">
            <ImageWithFallback
              src={baseImage}
              alt="TikTok video preview"
              className="w-full h-full object-cover"
            />
            {renderTextOverlays(320, 568)}
            
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Play size={24} className="text-white ml-1" fill="white" />
              </div>
            </div>
          </div>
        ) : (
          <div className="aspect-[9/16] bg-gray-800 flex items-center justify-center">
            <p className="text-white text-sm">Upload image to preview</p>
          </div>
        )}
      </div>
      
      {/* TikTok UI Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
        <div className="flex items-end justify-between">
          <div className="flex-1 text-white">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-semibold">R</span>
              </div>
              <span className="font-semibold">@yourrestaurant</span>
              <Button size="sm" className="bg-red-500 hover:bg-red-600 text-white h-6 px-3 text-xs">
                Follow
              </Button>
            </div>
            <p className="text-sm mb-2">Fresh ingredients, amazing taste! 🍔✨ #FoodTok #Delicious</p>
            <div className="flex items-center space-x-2 text-xs">
              <Music size={12} />
              <span>original sound - Your Restaurant</span>
            </div>
          </div>
          
          {/* Right Side Actions */}
          <div className="flex flex-col items-center space-y-4 ml-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center mb-1">
                <Heart size={20} className="text-white" />
              </div>
              <span className="text-white text-xs">2.1K</span>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center mb-1">
                <MessageCircle size={20} className="text-white" />
              </div>
              <span className="text-white text-xs">156</span>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center mb-1">
                <Share size={20} className="text-white" />
              </div>
              <span className="text-white text-xs">89</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const XPreview = () => (
    <div className="bg-white rounded-lg shadow-lg max-w-sm mx-auto border">
      {/* X Post Header */}
      <div className="p-3 flex items-start space-x-3">
        <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white font-bold text-sm">X</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2">
            <p className="font-bold text-sm">Your Restaurant</p>
            <p className="text-gray-500 text-sm">@yourrestaurant · 2h</p>
          </div>
          
          {/* Tweet Text */}
          <p className="text-sm mt-1">
            Fresh ingredients meet culinary excellence! Our latest creation is ready to tantalize your taste buds 🍽️✨ 
            <span className="text-blue-500"> #FoodieLife #FreshEats #DeliciousFood</span>
          </p>
          
          {/* Image */}
          <div className="mt-3 rounded-xl overflow-hidden border">
            {baseImage ? (
              <div className="relative aspect-video bg-gray-100">
                <ImageWithFallback
                  src={baseImage}
                  alt="X post preview"
                  className="w-full h-full object-cover"
                />
                {renderTextOverlays(400, 225)}
              </div>
            ) : (
              <div className="aspect-video bg-gray-200 flex items-center justify-center">
                <p className="text-gray-400 text-sm">Upload image to preview</p>
              </div>
            )}
          </div>
          
          {/* Engagement Stats */}
          <div className="flex items-center justify-between mt-3 text-gray-500 text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-1">
                <MessageCircle size={16} />
                <span>23</span>
              </div>
              <div className="flex items-center space-x-1">
                <Share size={16} />
                <span>12</span>
              </div>
              <div className="flex items-center space-x-1">
                <Heart size={16} />
                <span>156</span>
              </div>
              <Bookmark size={16} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Card className="h-full">
      <CardContent className="p-4 h-full">
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Social Media Preview</h3>
          <p className="text-sm text-muted-foreground">See how your ad will look on different platforms</p>
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
          <TabsList className="grid w-full grid-cols-4 mb-4">
            <TabsTrigger value="facebook" className="flex items-center space-x-1">
              <Facebook size={14} />
              <span className="hidden sm:inline truncate">Facebook</span>
            </TabsTrigger>
            <TabsTrigger value="instagram" className="flex items-center space-x-1">
              <Instagram size={14} />
              <span className="hidden sm:inline">Instagram</span>
            </TabsTrigger>
            <TabsTrigger value="tiktok" className="text-xs">
              TikTok
            </TabsTrigger>
            <TabsTrigger value="x" className="text-xs">
              X
            </TabsTrigger>
          </TabsList>
          
          <div className="overflow-auto h-full pb-16">
            <TabsContent value="facebook" className="mt-0">
              <FacebookPreview />
            </TabsContent>
            
            <TabsContent value="instagram" className="mt-0">
              <InstagramPreview />
            </TabsContent>
            
            <TabsContent value="tiktok" className="mt-0">
              <TikTokPreview />
            </TabsContent>
            
            <TabsContent value="x" className="mt-0">
              <XPreview />
            </TabsContent>
          </div>
        </Tabs>
      </CardContent>
    </Card>
  );
}