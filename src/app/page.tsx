import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BestSellers from "@/components/BestSellers";
import ExperienceSection from "@/components/ExperienceSection";
import ChooseBase from "@/components/ChooseBase";
import MysteryBox from "@/components/MysteryBox";
import LiveStock from "@/components/LiveStock";
import Reviews from "@/components/Reviews";
import InstagramGrid from "@/components/InstagramGrid";
import VideoSection from "@/components/VideoSection";
import EmailWaitlist from "@/components/EmailWaitlist";
import Footer from "@/components/Footer";

// Dynamic import for the 3D viewer (client-only, no SSR)
const Cap3DViewer = dynamic(() => import("@/components/Cap3DViewer"), {
  ssr: false,
  loading: () => (
    <div
      className="py-20 flex items-center justify-center"
      style={{ background: "#0f0e1a", minHeight: 600 }}
    >
      <div className="text-center">
        <div className="w-16 h-16 border-2 border-modu-yellow border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-modu-yellow font-bold tracking-widest text-sm">LOADING FD3D...</p>
      </div>
    </div>
  ),
});

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <BestSellers />
      <ExperienceSection />
      <Cap3DViewer />
      <ChooseBase />
      <MysteryBox />
      <LiveStock />
      <Reviews />
      <InstagramGrid />
      <VideoSection />
      <EmailWaitlist />
      <Footer />
    </main>
  );
}
