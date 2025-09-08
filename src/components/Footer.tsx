const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 p-6 lg:p-8 text-center text-muted-foreground text-sm border-t border-border bg-card/30">
      <div className="max-w-4xl mx-auto">
        <p>
          © {currentYear} GraceLens — Built with ❤️ • Follow on Instagram{" "}
          <a 
            href="https://instagram.com/gracelens" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-accent hover:text-accent/80 transition-colors"
          >
            @gracelens
          </a>
        </p>
        <p className="mt-2 text-xs">
          Capturing love stories across India and beyond • 
          <a 
            href="mailto:pankajguwalani0@gmail.com" 
            className="text-accent hover:text-accent/80 transition-colors ml-1"
          >
            pankajguwalani0@gmail.com
          </a> • 
          <a 
            href="tel:+918983583558" 
            className="text-accent hover:text-accent/80 transition-colors ml-1"
          >
            +91 89835 83558
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;