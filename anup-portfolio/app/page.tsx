import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { ExperienceSection } from "@/components/sections/experience";
import { DesignStudies } from "@/components/sections/design-studies";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Skills } from "@/components/sections/skills";
import { Journey } from "@/components/sections/journey";
import { Certifications } from "@/components/sections/certifications";
import { GithubActivity } from "@/components/sections/github-activity";
import { Testimonials } from "@/components/sections/testimonials";
import { ContactCta } from "@/components/sections/contact-cta";

/**
 * Order tells the story: who I am, how I ship, the proof (experience,
 * design studies, projects), the toolkit and background, then get in touch.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Process />
      <ExperienceSection />
      <DesignStudies />
      <FeaturedProjects />
      <Skills />
      <Journey />
      <Certifications />
      <GithubActivity />
      <Testimonials />
      <ContactCta />
    </>
  );
}
