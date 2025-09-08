import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const About = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="grid lg:grid-cols-[1fr_360px] gap-6 p-6 lg:p-8 mt-12">
      <div className="space-y-6">
        <h3 className="text-2xl font-bold">About</h3>
        
        <p className="text-muted-foreground leading-relaxed">
          I capture authentic moments with a documentary approach, blending cinematic portraits 
          and candid storytelling. My aim is to make you comfortable and deliver photographs 
          that age beautifully, preserving the genuine emotions and intimate moments of your special day.
        </p>
        
        <div className="space-y-3">
          <h4 className="font-semibold text-lg">Services</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-accent rounded-full"></span>
              Full-day wedding coverage
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-accent rounded-full"></span>
              Pre-wedding & engagement sessions
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-accent rounded-full"></span>
              Albums, prints & canvas
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-accent rounded-full"></span>
              Destination wedding photography
            </li>
          </ul>
        </div>
        
        <div className="space-y-3">
          <h4 className="font-semibold text-lg">Selected Clients</h4>
          <p className="text-muted-foreground">
            Private & destination weddings across India, UAE, and UK. 
            Trusted by couples who value authentic storytelling and timeless imagery.
          </p>
        </div>
      </div>

      <Card className="glass-card p-6 space-y-6">
        <h4 className="font-bold text-lg">Contact & Booking</h4>
        
        <div className="space-y-3">
          <div className="space-y-1">
            <div className="text-sm text-muted-foreground">Email</div>
            <a 
              href="mailto:pankajguwalani0@gmail.com" 
              className="text-accent hover:text-accent/80 transition-colors font-medium"
            >
              pankajguwalani0@gmail.com
            </a>
          </div>
          
          <div className="space-y-1">
            <div className="text-sm text-muted-foreground">Phone</div>
            <a 
              href="tel:+918983583558" 
              className="text-accent hover:text-accent/80 transition-colors font-medium"
            >
              +91 89835 83558
            </a>
          </div>
        </div>

        <Button variant="hero" className="w-full" onClick={scrollToContact}>
          Inquire Now
        </Button>

        <div className="space-y-3 pt-4 border-t border-border">
          <h5 className="font-semibold">Availability</h5>
          <p className="text-sm text-muted-foreground">
            Typically booked 2-6 months in advance. Destination shoots available worldwide.
          </p>
          
          <div className="space-y-2">
            <h6 className="font-medium">Package Examples</h6>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Essentials — 6 hrs, 250 edited photos</li>
              <li>• Signature — Full day, 800+ edited photos, album</li>
              <li>• Destination — Custom pricing</li>
            </ul>
          </div>
        </div>
      </Card>
    </section>
  );
};

export default About;