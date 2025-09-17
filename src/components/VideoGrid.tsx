import { Play, Camera, Wifi, Signal, Zap } from "lucide-react";
import { useState } from "react";

interface VideoFeed {
  id: string;
  name: string;
  location: string;
  status: "active" | "offline" | "recording";
  thumbnail: string;
  lastUpdate: string;
}

interface VideoGridProps {
  onVideoSelect: (videoId: string) => void;
  selectedVideo: string | null;
}

const VideoGrid = ({ onVideoSelect, selectedVideo }: VideoGridProps) => {
  const videoFeeds: VideoFeed[] = [
    {
      id: "cam-001",
      name: "Main Entrance",
      location: "Building A - Level 1",
      status: "active",
      thumbnail: "/api/placeholder/320/240",
      lastUpdate: "2 min ago"
    },
    {
      id: "cam-002", 
      name: "Cafeteria",
      location: "Building A - Level 2",
      status: "recording",
      thumbnail: "/api/placeholder/320/240",
      lastUpdate: "Live"
    },
    {
      id: "cam-003",
      name: "Manufacturing Floor",
      location: "Building B - Level 1", 
      status: "active",
      thumbnail: "/api/placeholder/320/240",
      lastUpdate: "1 min ago"
    },
    {
      id: "cam-004",
      name: "Storage Room",
      location: "Building B - Level 2",
      status: "offline",
      thumbnail: "/api/placeholder/320/240",
      lastUpdate: "5 min ago"
    },
    {
      id: "cam-005",
      name: "Parking Lot",
      location: "Outdoor - Section A",
      status: "active",
      thumbnail: "/api/placeholder/320/240", 
      lastUpdate: "Live"
    },
    {
      id: "cam-006",
      name: "Emergency Exit",
      location: "Building A - Level 3",
      status: "recording",
      thumbnail: "/api/placeholder/320/240",
      lastUpdate: "3 min ago"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "text-success";
      case "recording": return "text-primary";
      case "offline": return "text-muted-foreground";
      default: return "text-muted-foreground";
    }
  };

  const getStatusDot = (status: string) => {
    switch (status) {
      case "active": return "bg-success";
      case "recording": return "bg-primary animate-pulse";
      case "offline": return "bg-muted-foreground";
      default: return "bg-muted-foreground";
    }
  };

  return (
    <div className="dashboard-card p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold font-heading text-primary flex items-center gap-3">
            <Signal className="w-6 h-6 text-accent animate-pulse" />
            CCTV Live Feeds
          </h2>
          <p className="text-muted-foreground mt-1">Select a camera to view real-time alerts</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-r from-success/20 to-success/10 border border-success/30">
          <div className="w-2 h-2 bg-success rounded-full pulse-glow"></div>
          <span className="text-sm font-medium text-success">6 Cameras Online</span>
          <Zap className="w-4 h-4 text-success" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {videoFeeds.map((feed) => (
          <div
            key={feed.id}
            onClick={() => onVideoSelect(feed.id)}
            className={`video-thumbnail group ${
              selectedVideo === feed.id ? "ring-2 ring-primary shadow-lg" : ""
            }`}
          >
            {/* Video Thumbnail */}
            <div className="aspect-video bg-gradient-to-br from-muted via-muted/70 to-muted/30 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>
              <Camera className="w-10 h-10 text-primary/70 z-10" />
              
              {/* Live indicator for active feeds */}
              {feed.status === "active" && (
                <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full bg-success/90 text-white text-xs font-medium">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                  LIVE
                </div>
              )}
              
              {/* Recording indicator */}
              {feed.status === "recording" && (
                <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full bg-destructive/90 text-white text-xs font-medium">
                  <div className="w-1.5 h-1.5 bg-white rounded-full pulse-glow"></div>
                  REC
                </div>
              )}
              
              <div className="absolute inset-0 bg-gradient-primary/20 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center backdrop-blur-sm">
                <div className="bg-white/20 rounded-full p-4 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                  <Play className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>

            {/* Feed Info */}
            <div className="p-4 bg-gradient-to-r from-card/50 to-transparent">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm text-foreground truncate">{feed.name}</h3>
                  <p className="text-xs text-muted-foreground truncate mt-0.5">{feed.location}</p>
                </div>
                <div className="flex items-center gap-2 text-xs ml-2">
                  <div className={`w-2 h-2 rounded-full ${getStatusDot(feed.status)}`} />
                  <span className={`font-medium ${getStatusColor(feed.status)}`}>
                    {feed.status.toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="text-xs text-muted-foreground font-medium">
                  {feed.lastUpdate}
                </div>
                <div className="w-1 h-1 bg-accent rounded-full"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoGrid;