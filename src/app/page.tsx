import { AutomationSpotlight } from "@/components/AutomationSpotlight";
import { ContactFooter } from "@/components/ContactFooter";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { getPortfolioData } from "@/lib/portfolio-store";

export const dynamic = "force-dynamic";

export default async function Home() {
  const {
    profile,
    navLinks,
    liveProjects,
    automationProject,
    workExperience,
    education,
    certifications,
    languages,
    skillPillars,
    contacts,
    totalProjects,
  } = await getPortfolioData();

  const githubContact = contacts.find((contact) => contact.id === "github");

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar
        name={profile.name}
        navLinks={navLinks}
        githubContact={githubContact}
      />

      <main id="main-content" className="flex-1">
        <Hero
          profile={profile}
          liveCount={liveProjects.length}
          skillPillarCount={skillPillars.length}
          totalProjects={totalProjects}
        />
        <ProjectsSection projects={liveProjects} />
        <AutomationSpotlight project={automationProject} />
        <ExperienceSection
          workExperience={workExperience}
          education={education}
          certifications={certifications}
          languages={languages}
        />
        <SkillsSection pillars={skillPillars} />
      </main>

      <ContactFooter
        name={profile.name}
        role={profile.role}
        contacts={contacts}
      />
    </div>
  );
}
