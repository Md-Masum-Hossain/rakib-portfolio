import Container from '@/components/common/Container';
import PageHeader from '@/components/common/PageHeader';
import AnimatedSection from '@/components/common/AnimatedSection';
import ProjectCard from '@/components/cards/ProjectCard';
import { projects } from '@/constants/projects';

function Projects() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Projects"
        description="Here are some web projects I have built to practice frontend development, component-based architecture, responsive design, and real-world UI implementation."
      />

      <AnimatedSection className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} {...project} />
            ))}
          </div>
        </Container>
      </AnimatedSection>
    </>
  );
}

export default Projects;