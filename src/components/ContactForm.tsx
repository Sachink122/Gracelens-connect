import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    phone: "",
    weddingDate: "",
    location: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState("");
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    // If webhook URL is provided, use n8n integration
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          mode: "no-cors",
          body: JSON.stringify({
            type: "contact_form",
            timestamp: new Date().toISOString(),
            data: formData,
            source: "GraceLens Wedding Portfolio"
          }),
        });

        toast({
          title: "Message Sent",
          description: "Your inquiry has been sent via n8n automation. We'll get back to you soon!",
        });
        
        // Reset form
        setFormData({
          name: "",
          email: "",
          message: "",
          phone: "",
          weddingDate: "",
          location: ""
        });
      } catch (error) {
        console.error("Webhook error:", error);
        toast({
          title: "Error",
          description: "There was an issue sending your message. Please try the email option.",
          variant: "destructive",
        });
      }
    } else {
      // Fallback to email
      const subject = encodeURIComponent(`Wedding Photography Inquiry from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nWedding Date: ${formData.weddingDate}\nLocation: ${formData.location}\n\nMessage:\n${formData.message}`
      );
      const mailto = `mailto:pankajguwalani0@gmail.com?subject=${subject}&body=${body}`;
      
      window.location.href = mailto;
      
      toast({
        title: "Opening Email Client",
        description: "Your email client will open with the pre-filled message.",
      });
    }

    setIsSubmitting(false);
  };

  const handleEmailDirect = () => {
    window.location.href = 'mailto:pankajguwalani0@gmail.com?subject=Wedding Photography Inquiry';
  };

  const sendWhatsApp = async () => {
    try {
      await fetch('http://localhost:5000/api/send-whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone, // must be in international format, e.g., '919876543210'
          message: formData.message,
        }),
      });
      toast({
        title: "WhatsApp Sent",
        description: "Your inquiry was sent via WhatsApp!",
      });
    } catch (error) {
      toast({
        title: "WhatsApp Error",
        description: "Could not send WhatsApp message.",
        variant: "destructive",
      });
    }
  };

  return (
    <section id="contact" className="p-6 lg:p-8 mt-12">
      <h3 className="text-2xl font-bold mb-6">Contact & Booking</h3>
      
      <div className="grid lg:grid-cols-[1fr_360px] gap-6">
        <Card className="glass-card p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your full name"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+91 98765 43210"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="weddingDate">Wedding Date</Label>
                <Input
                  id="weddingDate"
                  name="weddingDate"
                  type="date"
                  value={formData.weddingDate}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Wedding Location</Label>
              <Input
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="City, venue or destination"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message *</Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell us about your wedding vision, style preferences, and any specific requirements..."
                className="min-h-32"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="webhookUrl">n8n Webhook URL (Optional)</Label>
              <Input
                id="webhookUrl"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                placeholder="https://your-n8n-instance.com/webhook/..."
                className="text-sm"
              />
              <p className="text-xs text-muted-foreground">
                Add your n8n webhook URL to enable automated booking workflow
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                type="submit" 
                variant="hero" 
                disabled={isSubmitting}
                className="flex-1"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
              
              <Button 
                type="button"
                variant="ghost-outline" 
                onClick={handleEmailDirect}
                className="flex-1"
              >
                Email Directly
              </Button>
            </div>
          </form>
        </Card>

        <Card className="glass-card p-6">
          <h4 className="font-bold mb-4">Quick Info</h4>
          
          <div className="space-y-4">
            <div>
              <h5 className="font-semibold text-accent mb-2">Response Time</h5>
              <p className="text-sm text-muted-foreground">
                We typically respond within 24 hours. For urgent inquiries, please call directly.
              </p>
            </div>
            
            <div>
              <h5 className="font-semibold text-accent mb-2">Booking Process</h5>
              <ol className="text-sm text-muted-foreground space-y-1">
                <li>1. Initial consultation call</li>
                <li>2. Package selection & customization</li>
                <li>3. Contract & 30% booking fee</li>
                <li>4. Pre-wedding planning session</li>
                <li>5. Wedding day coverage</li>
                <li>6. Gallery delivery (2-3 weeks)</li>
              </ol>
            </div>

            <div>
              <h5 className="font-semibold text-accent mb-2">What to Include</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Wedding date & location</li>
                <li>• Estimated guest count</li>
                <li>• Style preferences</li>
                <li>• Special moments to capture</li>
                <li>• Budget range</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ContactForm;