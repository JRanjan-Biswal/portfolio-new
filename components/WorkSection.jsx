const WorkSection = () => {
    const workExperience = [
      {
        period: "July 2022 - Dec 2023",
        duration: "1 Year & 6 Months",
        company: "Tech Rational.,",
        location: "Gandhinagar (Gujarat)",
        position: "Sr. Software Developer (Full Stack Developer)",
        tech: "Ionic Framework, Cordova/Capacitor, HTML/CSS, JavaScript/TypeScript, Angular, Redux, NgRx, Node.js/Express, PHP, Laravel, CodeIgniter, RESTful APIs, MySQL, PostgreSQL, Git, GitHub, GitLab, Docker, Kubernetes",
        projects: [
          "Innovee: CRM Web Application",
          "TastyTouch: Food Delivery Mobile App",
          "Mytro: Mobile App",
          "Strawberry Creative: WorkFlow Web Application",
          "MMD Sales: Sales Field Mobile App",
          "i-Uganda: Community Mobile App",
          "CrystalFrozen: Mobile & Web Application",
          "Beyond Fruits: Mobile & Web Application",
          "ShopG: Mobile & Web Application",
          "MyTroDeals: Mobile App",
          "Pathaka: E-commerce Web Application",
          "Evoq Imaging: Web Application",
          "VouchersToShop: Web Application",
          "Keshav: Entry Pass Web Application"
        ]
      },
      {
        period: "2020 - June 2022",
        duration: "2 Years",
        company: "WebappX Technology.,",
        location: "Hospitality Lane, PA (USA)",
        position: "Sr. Software Analyst & Developer",
        tech: "Google Blockly Framework, JavaScript, HTML/CSS, Angular, Node, PHP, MySQL, MongoDB, RESTful APIs, Postman, Git/GitHub, JIRA",
        projects: [
          "Lamar: Hotel-Chain ERP Web Application",
          "InstantFood: Hotel Food Delivery Mobile App",
          "DigiWizards: V-Card Mobile App",
          "Conscious: Auto Call Recording Mobile App",
          "SMSWay: SMS Gateway Web Application",
          "SchoolMyLes: Common Admission Web Application",
          "MyTrade: Indices Info Web Application",
          "CodeX: Blockly Web Application"
        ]
      },
      {
        period: "March 2019 - Dec 2020",
        duration: "1 Year & 10 Months",
        company: "Trinity Infocom.,",
        location: "Shyamal, Ahmedabad (Gujarat)",
        position: "MEAN / LAMP Stacks Developer",
        tech: "Angular, TypeScript, Node.js, Express.js, MongoDB, MySQL, Postman, Git/GitHub, HTML/CSS, Bootstrap, PHP, CodeIgniter/Laravel",
        projects: [
          "PhoneWale: Multi Store Management Web Application & Marketplace Website",
          "PhoneInfo: Web Scraper System & Data Management Tools Web Application",
          "Cuetech: I.T. Products & Services Order Management Web Application",
          "FunkyFries: Retail POS Web Application",
          "V-Coupons: Affiliate Marketing Web Application & APIs"
        ]
      }
    ];
  
    return (
      <section id="portfolio" className="py-16 sm:py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-10 sm:mb-12 animate-fade-in-up">Work</h2>
  
          <div className="space-y-6 sm:space-y-8">
            {workExperience.map((job, index) => (
              <div 
                key={index} 
                className="glass rounded-lg p-5 sm:p-6 lg:p-8 hover:border-foreground transition-all hover:shadow-lg animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-5 sm:mb-6">
                  <div>
                    <p className="text-foreground font-semibold text-sm sm:text-base">{job.period}</p>
                    <p className="text-muted-foreground text-xs sm:text-sm">{job.duration}</p>
                  </div>
                  <div>
                    <p className="text-foreground font-semibold text-sm sm:text-base">{job.company}</p>
                    <p className="text-muted-foreground text-xs sm:text-sm">{job.location}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-foreground font-semibold text-sm sm:text-base">{job.position}</p>
                  </div>
                </div>
  
                <div className="mb-5 sm:mb-6">
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{job.tech}</p>
                </div>
  
                <div>
                  <h4 className="text-foreground font-semibold mb-3 text-sm sm:text-base">Live Web & Mobile App Projects:</h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {job.projects.map((project, pIndex) => (
                      <p key={pIndex} className="text-muted-foreground text-xs sm:text-sm">○ {project}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };
  
  export default WorkSection;
  