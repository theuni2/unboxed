"use client";

import { useEffect, useState } from "react";
import { INITIAL_TEEN_VOICES, type TeenVoice, type WomanProfile } from "@/data/unboxed";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { IntroSection } from "./IntroSection";
import { VisionMissionSection } from "./VisionMissionSection";
import { BreakingTheBoxSection } from "./BreakingTheBoxSection";
import { PodcastSection } from "./PodcastSection";
import { WorkbookSection } from "./WorkbookSection";
import { CommunitySection } from "./CommunitySection";
import { GetInvolvedBanner } from "./GetInvolvedBanner";
import { Footer } from "./Footer";
import { StoryModal } from "./StoryModal";
import { TeenVoiceModal } from "./TeenVoiceModal";
import { InvolvedDrawer } from "./InvolvedDrawer";

const STORAGE_KEY = "unboxed_teen_voices_v1";

export function UnboxedApp() {
  const [activeStory, setActiveStory] = useState<WomanProfile | null>(null);
  const [teenModalOpen, setTeenModalOpen] = useState(false);
  const [involvedOpen, setInvolvedOpen] = useState(false);
  const [selectedEpisodeNumber, setSelectedEpisodeNumber] = useState("03");
  const [teenVoices, setTeenVoices] = useState<TeenVoice[]>(INITIAL_TEEN_VOICES);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved) && saved.length > 0) {
        setTeenVoices([...saved, ...INITIAL_TEEN_VOICES].slice(0, 6));
      }
    } catch {
      // Keep initial voices if localStorage is restricted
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

  const handleJumpToEpisode = (episodeNumber: string) => {
    setSelectedEpisodeNumber(episodeNumber);
    setActiveStory(null);
    document.getElementById("podcast")?.scrollIntoView();
  };

  return (
    <>
      <Navbar onOpenInvolved={() => setInvolvedOpen(true)} />

      <main id="main-content">
        <HeroSection />
        <IntroSection />
        <VisionMissionSection />
        <BreakingTheBoxSection
          teenVoices={teenVoices}
          onSelectStory={(profile) => setActiveStory(profile)}
          onOpenTeenModal={() => setTeenModalOpen(true)}
        />
        <PodcastSection
          selectedEpisodeNumber={selectedEpisodeNumber}
          onSelectEpisode={setSelectedEpisodeNumber}
        />
        <WorkbookSection />
        <CommunitySection />
        <GetInvolvedBanner onOpenInvolved={() => setInvolvedOpen(true)} />
      </main>

      <Footer />

      <StoryModal
        profile={activeStory}
        onClose={() => setActiveStory(null)}
        onJumpToEpisode={handleJumpToEpisode}
      />
      <TeenVoiceModal
        open={teenModalOpen}
        onClose={() => setTeenModalOpen(false)}
        onSubmitted={handleTeenVoiceSubmitted}
      />
      <InvolvedDrawer open={involvedOpen} onClose={() => setInvolvedOpen(false)} />
    </>
  );
}
