const TechStackSection = () => {
    const techStack = [
      {
        title: "Tech Stack",
        subtitle: "HTML, CSS, JavaScript, TypeScript, Angular, Ionic, Express, Node.js, .Net, MongoDB, MySQL and PHP Codeignitor",
        description: "For front-end development, I typically use HTML, CSS, JavaScript, and TypeScript with Angular. For backend integration, I often utilize the MEAN or LAMP stack, leveraging either Node.js or CodeIgniter."
      },
      {
        title: "Front-End Side",
        subtitle: "HTML, CSS, JavaScript, TypeScript, Angular, Ionic, Express, Codeigniter.",
        description: "For frontend development in my projects, I use HTML, CSS, JavaScript, TypeScript, Angular, and Ionic (for mobile/PWA), along with the PHP framework CodeIgniter."
      },
      {
        title: "Back-End Side",
        subtitle: "PHP, CodeIgniter, JavaScript, Node.js, Express.js, MySQL, MongoDB, Linux, Apache, Nginx, Docker, Git, RESTful API",
        description: "Choosing the backend tech stack involves carefully selecting components such as databases, servers, frameworks, and operating systems. I prefer using either the MEAN or LAMP stack, depending on the application's needs."
      },
      {
        title: "UI & Styling",
        subtitle: "HTML, CSS, Sass, jQuery, Bootstrap, Tailwind CSS, Material-UI, Media queries, Flexbox, Grid, Animations, (GSAP, Anime.js)",
        description: "My front-end UI and styling skills include HTML, CSS, Sass, jQuery, Bootstrap, Tailwind CSS, Material-UI, Figma, responsive design, and animations using CSS and JavaScript libraries such as GSAP and Anime.js."
      },
      {
        title: "Database",
        subtitle: "MySQL, PostgreSQL, MongoDB, SQL, Sequelize, Mongoose, Schema design, indexing, normalization, Entity-relationship modeling (ER), document-based modeling",
        description: "I use MySQL and MongoDB for efficient data storage, retrieval, and querying. My skills include SQL, ORM/ODM, schema design, and data modeling."
      },
      {
        title: "RestAPI / APIs",
        subtitle: "API Design, Documentation, Express.js, Codeigniter, JWT, OAuth, Postman, Swagger, Rate Limiting, Validation, CORS, HTTPS, Third-party API Integration",
        description: "My API/REST API skills include RESTful API design, Express.js, CodeIgniter, JWT, OAuth, Postman, Swagger, API security, unit and integration testing, and third-party API integration."
      }
    ];
  
    return (
      <section id="services" className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {techStack.map((tech, index) => (
              <div 
                key={index} 
                className="space-y-3 p-4 sm:p-5 glass rounded-lg hover:border-foreground transition-all hover:shadow-lg hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl sm:text-2xl font-bold">{tech.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground font-medium leading-snug">{tech.subtitle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };
  
  export default TechStackSection;
  