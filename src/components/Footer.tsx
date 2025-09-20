import { Shield, Github, Linkedin, Mail, Eye, Zap, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const teamMembers = [
    { name: "Ankur Deewan", role: "Backend/ ML Engineer", contact: "ankur@safeeye.ai", specialty: "Machine Learning" },
    { name: "Sanvi Shan", role: "Frontend Developer", contact: "sanvi@safeeye.ai", specialty: "React & TypeScript" },
    { name: "Avinandan Gupta", role: "UI/UX Designer", contact: "avinandan@safeeye.ai", specialty: "Desigining" },
    { name: "Neehit Sharma", role: "UI/UX Designer", contact: "neehit@safeeye.ai", specialty: "User Experience" },
    { name: "Arya Basak", role: "Researcher", contact: "arya@safeeye.ai", specialty: "Gatekeeper" },
    { name: "Sambhav Otta", role: "Research and Analytics", contact: "sambhav@safeeye.ai", specialty: "Execution and Implementation" }
  ];

  return (
    <footer id="team" className="bg-gradient-to-br from-card via-card to-muted/20 border-t border-primary/20 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/3 w-96 h-96 gradient-mesh rounded-full blur-3xl animate-rotate"></div>
        <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-accent/30 rounded-full blur-2xl floating"></div>
      </div>
      
      <div className="container mx-auto px-6 py-16 relative z-10">
        {/* Team Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Star className="w-8 h-8 text-accent animate-pulse" />
              <h2 className="text-4xl font-bold font-heading text-foreground">
                Meet the <span className="text-primary">SafeEye by Team Nexa</span> Team
              </h2>
              <Star className="w-8 h-8 text-primary animate-pulse" />
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Passionate engineers building the future of facility compliance monitoring
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="dashboard-card p-8 text-center group hover:scale-105 transition-all duration-500 floating" style={{animationDelay: `${index * 0.5}s`}}>
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 neon-glow">
                    <span className="text-2xl font-bold text-white">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full pulse-glow flex items-center justify-center">
                    <Zap className="w-3 h-3 text-background" />
                  </div>
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">{member.name}</h3>
                <p className="text-primary font-semibold mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground mb-4">{member.specialty}</p>
                <Button variant="outline" size="sm" className="hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 group">
                  <Mail className="w-3 h-3 mr-2" />
                  <span className="font-medium">Contact</span>
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-border/50 pt-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo & Info */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-xl neon-glow">
                  <Eye className="w-7 h-7 text-white animate-pulse" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full pulse-glow">
                  <Zap className="w-2 h-2 text-background ml-1 mt-1" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  Safe<span className="text-accent">Eye</span>
                </h3>
                <p className="text-sm text-muted-foreground font-medium">AI-Powered Compliance Monitor</p>
              </div>
            </div>

            {/* Links */}
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 group">
                <Github className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                <span className="font-medium">GitHub</span>
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 group">
                <Linkedin className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                <span className="font-medium">LinkedIn</span>
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 group">
                <Mail className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                <span className="font-medium">Contact</span>
              </Button>
            </div>

            {/* Copyright */}
            <div className="text-sm text-muted-foreground text-center md:text-right">
              <p className="font-medium">© 2025 SafeEye Team</p>
              <p className="text-xs text-accent">Built for Smart India Hackathon 2025</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;