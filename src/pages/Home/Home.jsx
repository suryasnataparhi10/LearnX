// pages/Home/Home.js
import AdsSection from "./AdsSection";
import HeroSection from "./HeroSection";
import LearnUIDesignCard from "./Learn";
import ProfileStrength from "./ProfileStrength";
import UserFeed from "./UserFeed";

export default function Home() {
  return (
    <div>
      <div className="d-flex flex-column gap-4">
        {/* Hero Section */}
        <HeroSection />

        {/* User Feed */}
        <UserFeed />

        {/* Learn Component */}
        <LearnUIDesignCard />

        {/* Ads Section - Now with 3 parts layout */}
        <AdsSection />
      </div>
    </div>
  );
}