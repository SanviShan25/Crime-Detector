import { Play, Camera, Wifi } from "lucide-react";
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
    <div className="dashboard-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold font-heading">CCTV Feeds</h2>
          <p className="text-sm text-muted-foreground">Select a camera to view alerts</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Wifi className="w-4 h-4" />
          6 Cameras Online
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
            <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
              <Camera className="w-8 h-8 text-muted-foreground/50" />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Play className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Feed Info */}
            <div className="p-3">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm truncate">{feed.name}</h3>
                  <p className="text-xs text-muted-foreground truncate">{feed.location}</p>
                </div>
                <div className="flex items-center gap-1 text-xs ml-2">
                  <div className={`w-2 h-2 rounded-full ${getStatusDot(feed.status)}`} />
                  <span className={getStatusColor(feed.status)}>
                    {feed.status}
                  </span>
                </div>
              </div>
              <div className="mt-2 text-xs text-muted-foreground">
                {feed.lastUpdate}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoGrid;