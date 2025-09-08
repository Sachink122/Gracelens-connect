import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import wedding1 from "@/assets/wedding-1.jpg";
import wedding2 from "@/assets/wedding-2.jpg";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadPriceList = () => {
    const data = `GraceLens - Wedding Photography Price List

Essentials Package — 6 hours — ₹35,000
• 250+ edited high-resolution photos
• Online gallery for 6 months
• Basic retouching

Signature Package — Full day — ₹85,000
• 800+ edited high-resolution photos
• Premium online gallery for 1 year
• Advanced retouching & artistic editing
• 50 printed photos
• Custom photo album

Destination Package — Custom pricing
• Multiple day coverage
• Travel & accommodation included
• Custom package based on requirements

Pre-wedding & Engagement Sessions — ₹15,000
• 2-3 hour session
• 100+ edited photos
• Location of your choice

Contact: pankajguwalani0@gmail.com | +91 89835 83558`;

    const blob = new Blob([data], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'GraceLens-Wedding-Photography-Pricelist.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="grid lg:grid-cols-[1fr_420px] gap-8 p-6 lg:p-8 items-center min-h-[80vh]">
      <div className="space-y-6">
        <h1 className="text-3xl lg:text-5xl font-bold leading-tight">
          Wedding photography that tells your love story — 
          <span className="text-accent"> natural, candid & timeless.</span>
        </h1>
        
        <p className="text-lg text-muted-foreground max-w-2xl">
          Available for weddings, pre-wedding shoots, and destination ceremonies. 
          Packages include full-day coverage, edited deliverables, and an online gallery for guests.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Button variant="hero" onClick={scrollToContact}>
            Book a shoot
          </Button>
          <Button variant="ghost-outline" onClick={downloadPriceList}>
            Download price list
          </Button>
        </div>

        <Card className="glass-card p-6 max-w-2xl">
          <div className="flex items-center justify-between flex-col sm:flex-row gap-4">
            <div>
              <div className="font-bold text-lg">Pankaj Guwalani</div>
              <div className="text-sm text-muted-foreground">Lead photographer — 8+ years</div>
            </div>
            <div className="text-right text-muted-foreground text-sm">
              Based in Mumbai • Travel worldwide
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3 mt-4">
            <span className="meta-tag">Full-day coverage</span>
            <span className="meta-tag">Digital album</span>
            <span className="meta-tag">2 photographers</span>
            <span className="meta-tag">Online gallery</span>
          </div>
        </Card>
      </div>

      <Card className="glass-card p-6">
        <div className="font-bold mb-3">Featured Work</div>
        <div className="grid grid-cols-2 gap-3">
          <img
            src={wedding1}
            alt="Featured wedding photography"
            className="w-full h-28 object-cover rounded-lg"
          />
          <img
            src={wedding2}
            alt="Featured wedding photography"
            className="w-full h-28 object-cover rounded-lg"
          />
        </div>
        <div className="text-sm text-muted-foreground mt-4">
          Weddings • Engagements • Candid moments
        </div>
      </Card>
    </section>
  );
};

export default Hero;