import { Github, Linkedin, Dribbble, Mail, Phone } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 sm:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">Let's Talk</h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-6">
              Have a project in mind? Let's discuss how we can work together to bring your ideas to life.
            </p>

            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Mail className="text-muted-foreground flex-shrink-0" size={20} />
                <span className="text-foreground text-sm sm:text-base">contact@jyotiranjanbiswal.com</span>
              </div>
              <div className="flex items-center space-x-4">
                <Phone className="text-muted-foreground flex-shrink-0" size={20} />
                <span className="text-foreground text-sm sm:text-base">(+91) 9726286345</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 mt-8">
              <a href="https://github.com/Dev-TusharJoshi" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-muted-foreground transition-all hover:scale-110">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/tushar-joshi-150792321" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-muted-foreground transition-all hover:scale-110">
                <Linkedin size={24} />
              </a>
              <a href="https://dribbble.com/Buddyse" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-muted-foreground transition-all hover:scale-110">
                <Dribbble size={24} />
              </a>
              <a href="https://www.behance.net/tusharjoshi18" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-muted-foreground transition-all hover:scale-110">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="glass rounded-lg p-6 sm:p-8 animate-scale-in">
            <form className="space-y-4 sm:space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input 
                  type="text" 
                  className="w-full glass px-4 py-3 focus:outline-none focus:border-foreground transition-all rounded-lg text-sm sm:text-base"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full glass px-4 py-3 focus:outline-none focus:border-foreground transition-all rounded-lg text-sm sm:text-base"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea 
                  rows={5}
                  className="w-full glass px-4 py-3 focus:outline-none focus:border-foreground transition-all resize-none rounded-lg text-sm sm:text-base"
                  placeholder="Your message"
                />
              </div>
              <button type="submit" className="w-full bg-foreground text-background px-8 py-3 hover:bg-foreground/90 transition-all hover:scale-105 font-medium rounded-lg">
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 pt-6 border-t border-border text-center">
          <p className="text-muted-foreground text-xs sm:text-sm">
            © 2025 Jyoti Ranjan Biswal. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
