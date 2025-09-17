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
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 gradient-mesh rounded-full opacity-10 blur-3xl animate-rotate"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/20 rounded-full opacity-20 blur-2xl floating"></div>
        <div className="absolute top-3/4 left-1/2 w-48 h-48 bg-primary/20 rounded-full opacity-15 blur-xl floating" style={{animationDelay: '2s'}}></div>
      </div>
      
      <Header />
      
      {/* Main Dashboard */}
      <main className="container mx-auto px-6 py-12 relative z-10">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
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