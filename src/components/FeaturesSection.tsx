import { AlertCircle, Route, ClipboardList, Clock, Users, TrendingUp, Zap, Activity } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const FeaturesSection = () => {
  const slaMetrics = [
    { label: "Critical Alerts", response: "< 2 min", current: 95, target: 95 },
    { label: "Warning Alerts", response: "< 5 min", current: 92, target: 90 },
    { label: "Compliance Rate", response: "Daily", current: 98, target: 98 }
  ];

  const serviceRouting = [
    { department: "Housekeeping", active: 3, pending: 1, priority: "medium" },
    { department: "Safety Team", active: 2, pending: 0, priority: "high" },
    { department: "Maintenance", active: 1, pending: 2, priority: "low" },
    { department: "Security", active: 4, pending: 1, priority: "high" }
  ];

  const complianceLog = [
    { time: "14:32", issue: "Spill cleanup completed", status: "resolved", duration: "3 min" },
    { time: "14:15", issue: "PPE violation reported", status: "acknowledged", duration: "2 min" },
    { time: "13:58", issue: "Cleaning schedule updated", status: "resolved", duration: "15 min" },
    { time: "13:45", issue: "Safety inspection passed", status: "resolved", duration: "1 min" },
    { time: "13:22", issue: "Equipment maintenance", status: "in-progress", duration: "18 min" }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "destructive";
      case "medium": return "secondary";
      case "low": return "outline";
      default: return "outline";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved": return "text-success";
      case "acknowledged": return "text-warning";
      case "in-progress": return "text-primary";
      default: return "text-muted-foreground";
    }
  };

  return (
    <section id="features" className="py-20 bg-gradient-to-br from-background via-background to-muted/20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 gradient-mesh rounded-full blur-3xl animate-rotate"></div>
        <div className="absolute bottom-1/3 left-1/3 w-48 h-48 bg-accent/30 rounded-full blur-2xl floating"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Activity className="w-8 h-8 text-accent animate-pulse" />
            <h2 className="text-4xl font-bold font-heading text-foreground">
              SafeEye <span className="text-primary">Features</span>
            </h2>
            <Zap className="w-8 h-8 text-primary animate-pulse" />
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Comprehensive AI-powered monitoring with real-time alerts, automated routing, and detailed compliance tracking
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* SLA Alerts */}
          <Card className="dashboard-card group hover:scale-105 transition-all duration-500">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 rounded-lg bg-gradient-primary">
                  <AlertCircle className="w-6 h-6 text-white" />
                </div>
                <span className="text-primary">SLA Alerts</span>
              </CardTitle>
              <CardDescription className="text-base">
                Real-time monitoring with severity-based response targets
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {slaMetrics.map((metric, index) => (
                <div key={index} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-foreground">{metric.label}</span>
                    <Badge variant="outline" className="font-medium">
                      {metric.response}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Current: <span className="text-success font-medium">{metric.current}%</span></span>
                      <span>Target: <span className="text-primary font-medium">{metric.target}%</span></span>
                    </div>
                    <Progress 
                      value={metric.current} 
                      className="h-3 bg-muted/50"
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Service Routing */}
          <Card className="dashboard-card group hover:scale-105 transition-all duration-500">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 rounded-lg bg-gradient-secondary">
                  <Route className="w-6 h-6 text-white" />
                </div>
                <span className="text-primary">Service Routing</span>
              </CardTitle>
              <CardDescription className="text-base">
                Automatic issue assignment to appropriate departments
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {serviceRouting.map((service, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-muted/50 to-muted/20 hover:from-muted/70 hover:to-muted/30 transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-primary/20">
                      <Users className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{service.department}</p>
                      <p className="text-sm text-muted-foreground">
                        <span className="text-accent font-medium">{service.active}</span> active, 
                        <span className="text-warning font-medium ml-1">{service.pending}</span> pending
                      </p>
                    </div>
                  </div>
                  <Badge variant={getPriorityColor(service.priority)} className="font-medium">
                    {service.priority.toUpperCase()}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Compliance Log */}
          <Card className="dashboard-card group hover:scale-105 transition-all duration-500">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 rounded-lg bg-gradient-to-r from-accent to-primary">
                  <ClipboardList className="w-6 h-6 text-white" />
                </div>
                <span className="text-primary">Compliance Log</span>
              </CardTitle>
              <CardDescription className="text-base">
                Historical record of all detections and responses
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {complianceLog.map((log, index) => (
                <div key={index} className="flex items-start justify-between p-4 rounded-xl bg-gradient-to-r from-muted/50 to-muted/20 hover:from-muted/70 hover:to-muted/30 transition-all duration-300">
                  <div className="flex items-start gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 flex-shrink-0 mt-1">
                      <Clock className="w-4 h-4 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-foreground text-sm">{log.issue}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                        <span className="font-medium">{log.time}</span>
                        <span>•</span>
                        <span className="text-accent">{log.duration}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${getStatusColor(log.status)} bg-current/10`}>
                    {log.status.replace('-', ' ').toUpperCase()}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;