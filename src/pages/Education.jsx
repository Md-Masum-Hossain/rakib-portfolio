import Container from '@/components/common/Container';
import PageHeader from '@/components/common/PageHeader';
import AnimatedSection from '@/components/common/AnimatedSection';
import EducationCard from '@/components/cards/EducationCard';
import educationIllustration from '@/assets/illustrations/education-illustration.svg';
import { educationTimeline } from '@/constants/education';

function Education() {
  return (
    <>
      <PageHeader
        eyebrow="Education"
        title="Education"
        description="My academic background and current learning path in Computer Science and Engineering."
        illustration={educationIllustration}
      />

      <AnimatedSection className="py-20 sm:py-24">
        <Container>
          <div className="relative space-y-6">
            <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-cyan-300/60 via-cyan-300/20 to-transparent sm:left-7" />
            {educationTimeline.map((item) => (
              <div key={item.title} className="relative pl-14 sm:pl-20">
                <span className="absolute left-[18px] top-7 h-4 w-4 rounded-full border-4 border-slate-950 bg-cyan-300 shadow-glow sm:left-[26px]" />
                <EducationCard {...item} />
              </div>
            ))}
          </div>
        </Container>
      </AnimatedSection>
    </>
  );
}

export default Education;