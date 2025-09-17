import { AlertTriangle, Shield, Clock, MapPin, ArrowRight } from "lucide-react";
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
    <div className="dashboard-card p-6 h-fit">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold font-heading">Alert Center</h2>
          <p className="text-sm text-muted-foreground">
            {selectedVideo ? "Showing alerts for selected camera" : "Recent system alerts"}
          </p>
        </div>
        <Badge variant="secondary" className="text-xs">
          {filteredAlerts.filter(a => a.status === "new").length} New
        </Badge>
      </div>

      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Shield className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">No alerts for this camera</p>
            <p className="text-xs">All systems running normally</p>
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
        <div className="mt-6 pt-4 border-t border-border">
          <Button variant="outline" size="sm" className="w-full justify-between">
            View All Alerts
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default AlertsPanel;