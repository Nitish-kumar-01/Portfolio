import { useEffect } from 'react';
import Hero from '../components/Hero';
import AboutEducation from '../components/AboutEducation';
import ExperienceTimeline from '../components/ExperienceTimeline';
import ProjectsSection from '../components/ProjectsSection';
import CompetitiveStats from '../components/CompetitiveStats';
import GitHubActivity from '../components/GitHubActivity';
import SkillsSection from '../components/SkillsSection';
import HireMeBanner from '../components/HireMeBanner';
import ContactSection from '../components/ContactSection';

export default function HomePage() {
  useEffect(() => {
    document.title = 'Nitish Kumar — Software Developer · IIT (BHU) · Full-Stack & CP';
  }, []);

  return (
    <main id="main-content">
      <Hero />
      <AboutEducation />
      <ExperienceTimeline />
      <ProjectsSection />
      <CompetitiveStats />
      <GitHubActivity />
      <SkillsSection />
      <HireMeBanner />
      <ContactSection />
    </main>
  );
}
