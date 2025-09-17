import { useState } from "react";
import Header from "@/components/Header";
import VideoGrid from "@/components/VideoGrid";
import AlertsPanel from "@/components/AlertsPanel";
import FeaturesSection from "@/components/FeaturesSection";
import Footer from "@/components/Footer";

const Index = () => {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const handleVideoSelect = (videoId: string) => {
    setSelectedVideo(videoId === selectedVideo ? null : videoId);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Main Dashboard */}
      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Video Grid - Takes up more space */}
          <div className="xl:col-span-2">
            <VideoGrid 
              onVideoSelect={handleVideoSelect}
              selectedVideo={selectedVideo}
            />
          </div>
          
          {/* Alerts Panel */}
          <div className="xl:col-span-1">
            <AlertsPanel selectedVideo={selectedVideo} />
          </div>
        </div>
      </main>

      <FeaturesSection />
      <Footer />
    </div>
  );
};

export default Index;