import { Shield, Activity, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="gradient-header shadow-lg border-b border-border/20">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-white/20 rounded-lg backdrop-blur-sm">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white font-heading">SafeEye</h1>
              <p className="text-xs text-white/80">AI-Powered Compliance Monitor</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#dashboard" className="text-white/90 hover:text-white transition-colors font-medium">
              Dashboard
            </a>
            <a href="#features" className="text-white/90 hover:text-white transition-colors font-medium">
              Features
            </a>
            <a href="#reports" className="text-white/90 hover:text-white transition-colors font-medium">
              Reports
            </a>
            <a href="#team" className="text-white/90 hover:text-white transition-colors font-medium">
              Team
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <Activity className="w-4 h-4 mr-2" />
              Live
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <Settings className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <User className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;