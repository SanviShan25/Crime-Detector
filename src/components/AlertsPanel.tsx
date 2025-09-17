import { AlertTriangle, Shield, Clock, MapPin, ArrowRight, Zap, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Alert {
  id: string;
  type: "critical" | "warning" | "info";
  title: string;
  description: string;
  location: string;
  timestamp: string;
  cameraId: string;
  status: "new" | "acknowledged" | "resolved";
}

interface AlertsPanelProps {
  selectedVideo: string | null;
}

const AlertsPanel = ({ selectedVideo }: AlertsPanelProps) => {
  // Mock alerts data - in real app this would come from props or API
  const allAlerts: Alert[] = [
    {
      id: "alert-001",
      type: "critical",
      title: "Spill Detected",
      description: "Liquid spill detected near workstation 3. Immediate cleanup required.",
      location: "Manufacturing Floor - Zone C",
      timestamp: "2 minutes ago",
      cameraId: "cam-003",
      status: "new"
    },
    {
      id: "alert-002", 
      type: "warning",
      title: "PPE Non-Compliance",
      description: "Worker without safety helmet detected in restricted area.",
      location: "Manufacturing Floor - Zone A",
      timestamp: "4 minutes ago", 
      cameraId: "cam-003",
      status: "acknowledged"
    },
    {
      id: "alert-003",
      type: "critical",
      title: "Cleaning Lapse",
      description: "Area not cleaned according to schedule. Overdue by 2 hours.",
      location: "Cafeteria - Table Area",
      timestamp: "15 minutes ago",
      cameraId: "cam-002", 
      status: "new"
    },
    {
      id: "alert-004",
      type: "info",
      title: "Normal Activity",
      description: "All compliance checks passed. No issues detected.",
      location: "Main Entrance",
      timestamp: "1 hour ago",
      cameraId: "cam-001",
      status: "resolved"
    },
    {
      id: "alert-005",
      type: "warning",
      title: "Unauthorized Access",
      description: "Person detected in restricted area during off-hours.",
      location: "Storage Room - Section B",
      timestamp: "5 minutes ago",
      cameraId: "cam-004",
      status: "new"
    }
  ];

  // Filter alerts based on selected video
  const filteredAlerts = selectedVideo 
    ? allAlerts.filter(alert => alert.cameraId === selectedVideo)
    : allAlerts.slice(0, 6); // Show recent alerts if no video selected

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "critical": return <AlertTriangle className="w-5 h-5 text-destructive" />;
      case "warning": return <Shield className="w-5 h-5 text-warning" />;
      case "info": return <Clock className="w-5 h-5 text-accent" />;
      default: return <Clock className="w-5 h-5" />;
    }
  };

  const getAlertBadgeVariant = (type: string) => {
    switch (type) {
      case "critical": return "destructive";
      case "warning": return "secondary"; 
      case "info": return "outline";
      default: return "outline";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new": return "text-destructive";
      case "acknowledged": return "text-warning";
      case "resolved": return "text-success";
      default: return "text-muted-foreground";
    }
  };

  return (
    <div className="dashboard-card p-8 h-fit">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold font-heading text-primary flex items-center gap-3">
            <Target className="w-6 h-6 text-accent animate-pulse" />
            Alert Center
          </h2>
          <p className="text-muted-foreground mt-1">
            {selectedVideo ? "Real-time alerts for selected camera" : "System-wide monitoring alerts"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="destructive" className="text-xs font-bold px-3 py-1 pulse-glow">
            {filteredAlerts.filter(a => a.status === "new").length} NEW
          </Badge>
          <Zap className="w-4 h-4 text-accent animate-pulse" />
        </div>
      </div>

      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <div className="relative">
              <Shield className="w-16 h-16 mx-auto mb-4 text-success floating" />
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-success/20 rounded-full animate-ping"></div>
            </div>
            <p className="text-base font-medium text-success">All Clear</p>
            <p className="text-sm text-muted-foreground">No alerts for this camera</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`alert-item ${
                alert.type === "critical" ? "alert-critical" :
                alert.type === "warning" ? "alert-warning" : "alert-info"
              }`}
            >
              <div className="flex-shrink-0">
                {getAlertIcon(alert.type)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <h4 className="font-semibold text-sm truncate">{alert.title}</h4>
                  <Badge variant={getAlertBadgeVariant(alert.type)} className="text-xs ml-2 flex-shrink-0">
                    {alert.type}
                  </Badge>
                </div>
                
                <p className="text-xs text-current/80 mb-2">{alert.description}</p>
                
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-current/70">
                    <MapPin className="w-3 h-3" />
                    {alert.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={getStatusColor(alert.status)}>
                      {alert.status}
                    </span>
                    <span className="text-current/60">{alert.timestamp}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {filteredAlerts.length > 0 && (
        <div className="mt-8 pt-6 border-t border-border/50">
          <Button variant="outline" size="sm" className="w-full justify-between hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 group">
            <span className="font-medium">View All Alerts</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default AlertsPanel;