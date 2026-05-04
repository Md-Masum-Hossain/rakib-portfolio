import AnimatedSection from '@/components/common/AnimatedSection';
import Card from '@/components/ui/Card';
import Container from '@/components/common/Container';
import SectionHeader from '@/components/common/SectionHeader';
import SkillBadge from '@/components/ui/SkillBadge';
import { skills } from '@/constants/skills';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/utils/animationVariants';

function Skills() {
  return (
    <AnimatedSection id="skills" className="py-20 sm:py-24">
      <Container>
        <div className="space-y-12">
          <SectionHeader
            eyebrow="Skills"
            title="Categorized capabilities with real product value."
            description="The stack is organized for clarity, maintainability, and production readiness instead of a random list of technologies."
          />

          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="grid gap-6 lg:grid-cols-3">
            {skills.map((group) => (
              <motion.div key={group.title} variants={staggerItem}>
                <Card className="h-full space-y-5">
                  <div>
                    <h3 className="text-2xl font-semibold text-white">{group.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{group.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <SkillBadge key={item}>{item}</SkillBadge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </AnimatedSection>
  );
}

export default Skills;