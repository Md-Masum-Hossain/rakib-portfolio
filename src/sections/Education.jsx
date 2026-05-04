import { motion } from 'framer-motion';
import AnimatedSection from '@/components/common/AnimatedSection';
import Card from '@/components/ui/Card';
import Container from '@/components/common/Container';
import SectionHeader from '@/components/common/SectionHeader';
import { educationTimeline } from '@/constants/education';
import { staggerContainer, staggerItem } from '@/utils/animationVariants';

function Education() {
  return (
    <AnimatedSection id="education" className="py-20 sm:py-24">
      <Container>
        <div className="space-y-12">
          <SectionHeader
            eyebrow="Education"
            title="Academic grounding and continuous professional growth."
            description="My learning path combines formal computer science education with ongoing frontend practice and real implementation work."
          />

          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} className="relative space-y-5">
            <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-cyan-300/60 via-cyan-300/20 to-transparent sm:left-7" />
            {educationTimeline.map((item) => (
              <motion.div key={`${item.title}-${item.year}`} variants={staggerItem} className="relative pl-14 sm:pl-20">
                <span className="absolute left-[18px] top-7 h-4 w-4 rounded-full border-4 border-slate-950 bg-cyan-300 shadow-glow sm:left-[26px]" />
                <Card className="space-y-3">
                  <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/75">{item.year}</p>
                  <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                  <p className="text-sm font-medium text-cyan-100">{item.institution}</p>
                  <p className="text-sm leading-7 text-slate-300">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </AnimatedSection>
  );
}

export default Education;