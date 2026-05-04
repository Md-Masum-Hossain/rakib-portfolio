import AnimatedSection from '@/components/common/AnimatedSection';
import Container from '@/components/common/Container';
import SectionHeader from '@/components/common/SectionHeader';
import ProjectCard from '@/components/ui/ProjectCard';
import { projects } from '@/constants/projects';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/utils/animationVariants';

function Projects() {
  return (
    <AnimatedSection id="projects" className="py-20 sm:py-24">
      <Container>
        <div className="space-y-12">
          <SectionHeader
            eyebrow="Projects"
            title="Six demo products built with a premium presentation layer."
            description="These examples are structured like client-ready work: clear messaging, intentional visuals, and a polished component architecture."
          />

          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <motion.div key={project.title} variants={staggerItem} className="h-full">
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </AnimatedSection>
  );
}

export default Projects;