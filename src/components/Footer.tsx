import { Shield, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const teamMembers = [
    { name: "Alex Chen", role: "AI/ML Engineer", contact: "alex@safeeye.ai" },
    { name: "Priya Sharma", role: "Computer Vision Specialist", contact: "priya@safeeye.ai" },
    { name: "Marcus Johnson", role: "Full Stack Developer", contact: "marcus@safeeye.ai" },
    { name: "Riya Patel", role: "UI/UX Designer", contact: "riya@safeeye.ai" }
  ];

  return (
    <footer id="team" className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-12">
        {/* Team Section */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold font-heading text-foreground mb-2">
              Meet the SafeEye Team
            </h2>
            <p className="text-muted-foreground">
              Passionate engineers building the future of facility compliance monitoring
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div key={index} className="dashboard-card p-6 text-center group">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-xl font-bold text-white">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="font-semibold text-foreground mb-1">{member.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                <Button variant="outline" size="sm" className="text-xs">
                  <Mail className="w-3 h-3 mr-1" />
                  Contact
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Logo & Info */}
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">SafeEye</h3>
                <p className="text-xs text-muted-foreground">AI-Powered Compliance Monitor</p>
              </div>
            </div>

            {/* Links */}
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                <Linkedin className="w-4 h-4 mr-2" />
                LinkedIn
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                <Mail className="w-4 h-4 mr-2" />
                Contact
              </Button>
            </div>

            {/* Copyright */}
            <div className="text-xs text-muted-foreground">
              © 2024 SafeEye Team. Built for Smart India Hackathon.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;