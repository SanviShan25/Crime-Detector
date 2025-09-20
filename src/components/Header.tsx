import { Shield, Activity, Settings, User, Zap, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="gradient-header shadow-2xl border-b border-primary/30 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-32 h-32 gradient-mesh rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-24 h-24 bg-accent/30 rounded-full blur-2xl floating"></div>
      </div>
      
      <div className="container mx-auto px-6 py-6 relative z-10">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-xl backdrop-blur-sm neon-glow">
                <Eye className="w-7 h-7 text-white animate-pulse" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full pulse-glow">
                <Zap className="w-3 h-3 text-background ml-0.5 mt-0.5" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white font-heading tracking-tight">
                Safe Eye<span className="text-accent"> by Team Nexa</span>
              </h1>
              <p className="text-sm text-white/90 font-medium">AI-Powered Compliance Monitor</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#dashboard" className="text-white/90 hover:text-white transition-all duration-300 font-medium hover:scale-105 relative group">
              Dashboard
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#features" className="text-white/90 hover:text-white transition-all duration-300 font-medium hover:scale-105 relative group">
              Features
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#reports" className="text-white/90 hover:text-white transition-all duration-300 font-medium hover:scale-105 relative group">
              Reports
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#team" className="text-white/90 hover:text-white transition-all duration-300 font-medium hover:scale-105 relative group">
              Team
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 hover:scale-105 transition-all duration-300 backdrop-blur-sm">
              <Activity className="w-4 h-4 mr-2 animate-pulse" />
              <span className="font-medium">Live</span>
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 hover:scale-105 transition-all duration-300 backdrop-blur-sm">
              <Settings className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 hover:scale-105 transition-all duration-300 backdrop-blur-sm">
              <User className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;