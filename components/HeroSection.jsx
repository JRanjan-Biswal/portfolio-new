import { Github, Linkedin, Dribbble } from "lucide-react";

const HeroSection = () => {
  const teamMembers = [
    "https://tusharnjoshi.com/assets/img/team/bhavik.jpg",
    "https://tusharnjoshi.com/assets/img/team/parth.jpg",
    "https://tusharnjoshi.com/assets/img/team/jaivin.jpeg",
    "https://tusharnjoshi.com/assets/img/team/jay.png",
    "https://tusharnjoshi.com/assets/img/team/prathana.jpg",
    "https://tusharnjoshi.com/assets/img/team/shoham.jpg",
    "https://tusharnjoshi.com/assets/img/team/mahesh.jpg",
    "https://tusharnjoshi.com/assets/img/team/sanjay.png",
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 sm:pt-20 px-4">
      {/* Decorative lines */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-muted to-transparent animate-fade-in"></div>
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-px h-32 bg-gradient-to-t from-transparent via-muted to-transparent animate-fade-in"></div>
      
      {/* Left side vertical text */}
      <div className="hidden lg:block absolute left-4 lg:left-12 top-1/2 transform -translate-y-1/2 -rotate-90 origin-center animate-slide-in-left">
        <div className="flex items-center space-x-4">
          <span className="text-foreground font-light tracking-widest text-sm">Full Stack</span>
          <div className="w-24 h-px bg-muted"></div>
        </div>
      </div>

      {/* Right side vertical text */}
      <div className="hidden lg:block absolute right-4 lg:right-12 top-1/2 transform -translate-y-1/2 rotate-90 origin-center animate-slide-in-right">
        <div className="flex items-center space-x-4">
          <span className="text-foreground font-bold tracking-[0.5em] text-lg">DEVELOPER</span>
        </div>
      </div>

      {/* Social icons on the right */}
      <div className="hidden lg:flex fixed right-8 top-1/2 transform -translate-y-1/2 flex-col space-y-6 z-40 animate-fade-in">
        <a href="https://github.com/Dev-TusharJoshi" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-muted-foreground transition-all hover:scale-110">
          <Github size={20} />
        </a>
        <a href="https://www.linkedin.com/in/tushar-joshi-150792321" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-muted-foreground transition-all hover:scale-110">
          <Linkedin size={20} />
        </a>
        <a href="https://dribbble.com/Buddyse" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-muted-foreground transition-all hover:scale-110">
          <Dribbble size={20} />
        </a>
        <a href="https://www.behance.net/tusharjoshi18" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-muted-foreground transition-all hover:scale-110">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/>
          </svg>
        </a>
        <a href="https://www.fiverr.com/buddyse" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-muted-foreground transition-all hover:scale-110">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23 13.5v-3c0-.276-.224-.5-.5-.5h-3c-.276 0-.5.224-.5.5v3c0 .276.224.5.5.5h3c.276 0 .5-.224.5-.5zm-4.5-4v-4c0-.276.224-.5.5-.5h3c.276 0 .5.224.5.5v4c0 .276-.224.5-.5.5h-3c-.276 0-.5-.224-.5-.5zm-4.5 4v-3c0-.276-.224-.5-.5-.5h-3c-.276 0-.5.224-.5.5v3c0 .276.224.5.5.5h3c.276 0 .5-.224.5-.5zm0-4.5v-3.5c0-.276-.224-.5-.5-.5h-3c-.276 0-.5.224-.5.5v3.5c0 .276.224.5.5.5h3c.276 0 .5-.224.5-.5zm-4.5 4.5v-3c0-.276-.224-.5-.5-.5h-3c-.276 0-.5.224-.5.5v3c0 .276.224.5.5.5h3c.276 0 .5-.224.5-.5zm0-9v4c0 .276-.224.5-.5.5h-3c-.276 0-.5-.224-.5-.5v-4c0-.276.224-.5.5-.5h3c.276 0 .5.224.5.5zm-4.5 9v-3c0-.276-.224-.5-.5-.5h-3c-.276 0-.5.224-.5.5v3c0 .276.224.5.5.5h3c.276 0 .5-.224.5-.5zm0-4.5v-8c0-.276-.224-.5-.5-.5h-3c-.276 0-.5.224-.5.5v8c0 .276.224.5.5.5h3c.276 0 .5-.224.5-.5z"/>
          </svg>
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
        {/* Left side - Image */}
        <div className="relative animate-scale-in">
          <div className="aspect-[4/5] overflow-hidden bg-muted transition-all hover:shadow-2xl glass">
            <img 
              src={'jrb.png'}
              alt="Jyoti Ranjan Biswal - Full Stack Developer"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>

        {/* Right side - Content */}
        <div className="space-y-4 sm:space-y-6 animate-fade-in-up">
          <div className="space-y-1 sm:space-y-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground flex-wrap">
              <span>Developer</span>
              <span>•</span>
              <span>Full Stack</span>
            </div>
            <div className="space-y-0">
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-light tracking-wider">
                Biswal
              </h1>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-wide">
                Jyoti Ranjan
              </h1>
            </div>
          </div>

          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            My mission is to craft clean, maintainable code that optimizes the development process while making coding enjoyable. By implementing structured and thoughtful practices, I enhance efficiency and creativity in every project.
          </p>

          <button className="bg-foreground text-background px-8 py-3 rounded-full hover:bg-foreground/90 transition-all hover:scale-105 font-medium">
            Resume
          </button>

          {/* Team section */}
          <div className="space-y-4 pt-4">
            <p className="text-muted-foreground italic text-sm sm:text-base">
              "I have worked with over<br />
              <span className="text-xl sm:text-2xl font-bold text-foreground">25 Buddyse</span> teams."
            </p>
            <div className="flex flex-wrap gap-2 sm:-space-x-2 sm:flex-nowrap">
              {teamMembers.map((member, index) => (
                <div key={index} className="w-10 h-10 rounded-full border-2 border-background overflow-hidden transition-transform hover:scale-110 hover:z-10">
                  <img 
                    src={member}
                    alt={`Team member ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
