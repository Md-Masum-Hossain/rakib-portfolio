import Container from '@/components/common/Container';
import PageHeader from '@/components/common/PageHeader';
import AnimatedSection from '@/components/common/AnimatedSection';
import SkillCard from '@/components/cards/SkillCard';
import codingIllustration from '@/assets/illustrations/coding-illustration.svg';
import { skills } from '@/constants/skills';

function Skills() {
  return (
    <>
      <PageHeader
        eyebrow="Skills"
        title="Technical Skills"
        description="A clear overview of the technologies, programming concepts, and tools I use in academic learning and web development practice."
        illustration={codingIllustration}
      />

      <AnimatedSection className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-6 xl:grid-cols-2">
            {skills.map((group) => (
              <SkillCard key={group.title} {...group} />
            ))}
          </div>
        </Container>
      </AnimatedSection>
    </>
  );
}

export default Skills;