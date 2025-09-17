import { AlertCircle, Route, ClipboardList, Clock, Users, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const FeaturesSection = () => {
  const slaMetrics = [
    { label: "Critical Alerts", response: "< 2 min", current: 85, target: 95 },
    { label: "Warning Alerts", response: "< 5 min", current: 92, target: 90 },
    { label: "Compliance Rate", response: "Daily", current: 96, target: 98 }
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
    <section id="features" className="py-16 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-heading text-foreground mb-4">
            SafeEye Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive AI-powered monitoring with real-time alerts, automated routing, and detailed compliance tracking
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* SLA Alerts */}
          <Card className="dashboard-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-primary" />
                SLA Alerts
              </CardTitle>
              <CardDescription>
                Real-time monitoring with severity-based response targets
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {slaMetrics.map((metric, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-medium">{metric.label}</span>
                    <Badge variant="outline" className="text-xs">
                      {metric.response}
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Current: {metric.current}%</span>
                      <span>Target: {metric.target}%</span>
                    </div>
                    <Progress 
                      value={metric.current} 
                      className="h-2"
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Service Routing */}
          <Card className="dashboard-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Route className="w-5 h-5 text-primary" />
                Service Routing
              </CardTitle>
              <CardDescription>
                Automatic issue assignment to appropriate departments
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {serviceRouting.map((service, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-sm">{service.department}</p>
                      <p className="text-xs text-muted-foreground">
                        {service.active} active, {service.pending} pending
                      </p>
                    </div>
                  </div>
                  <Badge variant={getPriorityColor(service.priority)} className="text-xs">
                    {service.priority}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Compliance Log */}
          <Card className="dashboard-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-primary" />
                Compliance Log
              </CardTitle>
              <CardDescription>
                Historical record of all detections and responses
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {complianceLog.map((log, index) => (
                <div key={index} className="flex items-start justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-start gap-3">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 flex-shrink-0 mt-0.5">
                      <Clock className="w-3 h-3 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm">{log.issue}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">{log.time}</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{log.duration}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`text-xs font-medium ${getStatusColor(log.status)}`}>
                    {log.status}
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