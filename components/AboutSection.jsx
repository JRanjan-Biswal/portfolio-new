const AboutSection = () => {
    const details = [
      { label: "Name", value: "Jyoti Ranjan Biswal" },
      { label: "Nationality", value: "Indian" },
      { label: "Phone", value: "(+91) 9726286345" },
      { label: "Experience", value: "20+ Years" },
      { label: "Freelance", value: "Available" },
      { label: "Language", value: "Odia / Hindi / English" },
    ];
  
    return (
      <section id="about" className="py-16 sm:py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-12 sm:mb-16 animate-fade-in-up">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">About</h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-4xl">
              Hello! I'm Jyoti Ranjan Biswal, a full-stack developer with 20 years of expertise in building scalable applications. 
              Specializing in Angular, Ionic, PHP (CodeIgniter), and Node.js, I deliver innovative solutions that make an impact. 
              Explore my portfolio to discover cutting-edge projects, and let's bring your vision to life!
            </p>
          </div>
  
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {details.map((detail, index) => (
              <div key={index} className="space-y-2 p-4 sm:p-5 glass rounded-lg hover:scale-105 transition-transform">
                <h3 className="text-muted-foreground text-xs sm:text-sm font-medium uppercase tracking-wide">{detail.label}</h3>
                <p className="text-foreground text-base sm:text-lg">{detail.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };
  
  export default AboutSection;
  