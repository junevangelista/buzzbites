import { useState, useRef, useCallback, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Slider } from "./ui/slider";
import { Separator } from "./ui/separator";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Upload, Type } from "lucide-react";
import { fbTemplates, defaultTextOverlay, fontOptions, fontWeightOptions } from "./constants/design-templates";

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

interface DesignCreatorProps {
  data: any;
  onUpdate: (section: string, data: any) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
}

export function DesignCreator({ data, onUpdate, canProceed }: DesignCreatorProps) {
  const [baseImage, setBaseImage] = useState<string | null>(data.design?.baseImage || null);
  const [textOverlays, setTextOverlays] = useState<TextOverlay[]>(data.design?.textOverlays || []);
  const [selectedOverlay, setSelectedOverlay] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Update parent data when design changes
  useEffect(() => {
    onUpdate('design', {
      baseImage,
      textOverlays
    });
  }, [baseImage, textOverlays]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setBaseImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const addTextOverlay = () => {
    const newOverlay: TextOverlay = {
      id: Date.now().toString(),
      ...defaultTextOverlay,
    };
    setTextOverlays([...textOverlays, newOverlay]);
    setSelectedOverlay(newOverlay.id);
  };

  const updateOverlay = (id: string, updates: Partial<TextOverlay>) => {
    setTextOverlays(overlays =>
      overlays.map(overlay =>
        overlay.id === id ? { ...overlay, ...updates } : overlay
      )
    );
  };

  const deleteOverlay = (id: string) => {
    setTextOverlays(overlays => overlays.filter(overlay => overlay.id !== id));
    setSelectedOverlay(null);
  };

  const handleMouseDown = (e: React.MouseEvent, overlayId: string) => {
    e.preventDefault();
    setSelectedOverlay(overlayId);
    setIsDragging(true);
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      const overlay = textOverlays.find(o => o.id === overlayId);
      if (overlay) {
        setDragOffset({
          x: e.clientX - rect.left - overlay.x,
          y: e.clientY - rect.top - overlay.y,
        });
      }
    }
  };

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging || !selectedOverlay || !canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const newX = e.clientX - rect.left - dragOffset.x;
    const newY = e.clientY - rect.top - dragOffset.y;
    
    updateOverlay(selectedOverlay, { x: newX, y: newY });
  }, [isDragging, selectedOverlay, dragOffset]);

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const selectedOverlayData = textOverlays.find(o => o.id === selectedOverlay);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2>Design Your Campaign</h2>
        <p className="text-muted-foreground">Upload your base image and add compelling text overlays</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Canvas Area */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Design Canvas</CardTitle>
            </CardHeader>
            <CardContent>
              {!baseImage ? (
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-12 text-center">
                  <Upload className="mx-auto mb-4 text-muted-foreground" size={48} />
                  <h3 className="mb-2">Upload Base Image</h3>
                  <p className="text-muted-foreground mb-4">Choose a high-quality image for your F&B campaign</p>
                  <Button onClick={() => fileInputRef.current?.click()}>
                    <Upload size={16} className="mr-2" />
                    Upload Image
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="relative">
                  <div
                    ref={canvasRef}
                    className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden cursor-crosshair"
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                  >
                    <ImageWithFallback
                      src={baseImage}
                      alt="Base campaign image"
                      className="w-full h-full object-cover"
                    />
                    {textOverlays.map((overlay) => (
                      <div
                        key={overlay.id}
                        className={`absolute cursor-move select-none ${
                          overlay.id === selectedOverlay ? 'ring-2 ring-primary' : ''
                        }`}
                        style={{
                          left: overlay.x,
                          top: overlay.y,
                          fontSize: overlay.fontSize,
                          color: overlay.color,
                          fontFamily: overlay.fontFamily,
                          fontWeight: overlay.fontWeight,
                          textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                        }}
                        onMouseDown={(e) => handleMouseDown(e, overlay.id)}
                      >
                        {overlay.text}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex space-x-2">
                    <Button onClick={() => fileInputRef.current?.click()} variant="outline">
                      <Upload size={16} className="mr-2" />
                      Change Image
                    </Button>
                    <Button onClick={addTextOverlay}>
                      <Type size={16} className="mr-2" />
                      Add Text
                    </Button>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Control Panel */}
        <div className="space-y-6">
          {/* Text Overlays List */}
          <Card>
            <CardHeader>
              <CardTitle>Text Overlays</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {textOverlays.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">No text overlays yet</p>
              ) : (
                textOverlays.map((overlay) => (
                  <div
                    key={overlay.id}
                    className={`p-3 rounded-lg border cursor-pointer ${
                      overlay.id === selectedOverlay ? 'border-primary bg-primary/5' : 'border-border'
                    }`}
                    onClick={() => setSelectedOverlay(overlay.id)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="truncate">{overlay.text}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteOverlay(overlay.id);
                        }}
                      >
                        ×
                      </Button>
                    </div>
                  </div>
                ))
              )}
              <Button onClick={addTextOverlay} className="w-full">
                <Type size={16} className="mr-2" />
                Add Text
              </Button>
            </CardContent>
          </Card>

          {/* Text Properties */}
          {selectedOverlayData && (
            <Card>
              <CardHeader>
                <CardTitle>Text Properties</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="text-content">Text Content</Label>
                  <Textarea
                    id="text-content"
                    value={selectedOverlayData.text}
                    onChange={(e) => updateOverlay(selectedOverlay!, { text: e.target.value })}
                    rows={2}
                  />
                </div>

                <div>
                  <Label htmlFor="font-family">Font Family</Label>
                  <Select
                    value={selectedOverlayData.fontFamily}
                    onValueChange={(value) => updateOverlay(selectedOverlay!, { fontFamily: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {fontOptions.map(font => (
                        <SelectItem key={font.value} value={font.value}>{font.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="font-size">Font Size: {selectedOverlayData.fontSize}px</Label>
                  <Slider
                    id="font-size"
                    min={12}
                    max={72}
                    step={1}
                    value={[selectedOverlayData.fontSize]}
                    onValueChange={([value]) => updateOverlay(selectedOverlay!, { fontSize: value })}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="text-color">Text Color</Label>
                  <div className="flex space-x-2 mt-2">
                    <Input
                      id="text-color"
                      type="color"
                      value={selectedOverlayData.color}
                      onChange={(e) => updateOverlay(selectedOverlay!, { color: e.target.value })}
                      className="w-12 h-8 p-0 border-none"
                    />
                    <Input
                      value={selectedOverlayData.color}
                      onChange={(e) => updateOverlay(selectedOverlay!, { color: e.target.value })}
                      placeholder="#ffffff"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* F&B Quick Templates */}
          <Card>
            <CardHeader>
              <CardTitle>Quick F&B Elements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {fbTemplates.map((template, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => {
                    const newOverlay: TextOverlay = {
                      id: Date.now().toString(),
                      text: template,
                      x: 50 + (index * 10),
                      y: 50 + (index * 20),
                      fontSize: 28,
                      color: "#ffffff",
                      fontFamily: "Impact",
                      fontWeight: "bold",
                      isSelected: false,
                    };
                    setTextOverlays([...textOverlays, newOverlay]);
                    setSelectedOverlay(newOverlay.id);
                  }}
                >
                  {template}
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Step Status */}
      {!canProceed && (
        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <p className="text-sm text-muted-foreground">
            📸 Upload a base image to continue to audience selection
          </p>
        </div>
      )}
    </div>
  );
}