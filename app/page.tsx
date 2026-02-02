import Hero from '@/components/Hero';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsSection from '@/components/SkillsSection';
import ExperienceSection from '@/components/ExperienceSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import { getProjects, getSkills, getWorkExperience, getTestimonials } from '@/lib/cosmic';

export default async function HomePage() {
  const [projects, skills, experiences, testimonials] = await Promise.all([
    getProjects(),
    getSkills(),
    getWorkExperience(),
    getTestimonials(),
  ]);

  return (
    <>
      <Hero />
      <ProjectsSection projects={projects} />
      <SkillsSection skills={skills} />
      <ExperienceSection experiences={experiences} />
      <TestimonialsSection testimonials={testimonials} />
    </>
  );
}