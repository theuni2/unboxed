"use client";

import { useEffect, useState } from "react";
import { LATEST_EPISODE_NUMBER, type TeenVoice } from "@/data/unboxed";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { IntroSection } from "./IntroSection";
import { VisionMissionSection } from "./VisionMissionSection";
import { BreakingTheBoxSection } from "./BreakingTheBoxSection";
import { BlogSection } from "./BlogSection";
import { PodcastSection } from "./PodcastSection";
import { WorkbookSection } from "./WorkbookSection";
import { CommunitySection } from "./CommunitySection";
import { Footer } from "./Footer";
import { TeenVoiceModal } from "./TeenVoiceModal";

const STORAGE_KEY = "unboxed_teen_voices_v1";

export function UnboxedApp() {
  const [teenModalOpen, setTeenModalOpen] = useState(false);
  const [selectedEpisodeNumber, setSelectedEpisodeNumber] = useState(LATEST_EPISODE_NUMBER);
  const [teenVoices, setTeenVoices] = useState<TeenVoice[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved) && saved.length > 0) {
        setTeenVoices(saved.slice(0, 6));
      }
    } catch {
      // Show no saved voices if localStorage is restricted
    }
  }, []);

  const handleTeenVoiceSubmitted = (voice: TeenVoice) => {
    setTeenVoices((prev) => {
      const userVoices = [voice, ...prev.filter((item) => item.isUser)];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userVoices.slice(0, 6)));
      } catch {
        // Ignore storage quota issues
      }
      return [voice, ...prev].slice(0, 6);
    });
  };

  return (
    <>
      <Navbar />

      <main id="main-content">
        <HeroSection />
        <IntroSection />
        <VisionMissionSection />
        <BreakingTheBoxSection
          teenVoices={teenVoices}
          onOpenTeenModal={() => setTeenModalOpen(true)}
        />
        <BlogSection />
        <PodcastSection
          selectedEpisodeNumber={selectedEpisodeNumber}
          onSelectEpisode={setSelectedEpisodeNumber}
        />
        <WorkbookSection />
        <CommunitySection />
      </main>

      <Footer />

      <TeenVoiceModal
        open={teenModalOpen}
        onClose={() => setTeenModalOpen(false)}
        onSubmitted={handleTeenVoiceSubmitted}
      />
    </>
  );
}
