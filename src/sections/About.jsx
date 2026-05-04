import AnimatedSection from '@/components/common/AnimatedSection';
import Card from '@/components/ui/Card';
import Container from '@/components/common/Container';
import SectionHeader from '@/components/common/SectionHeader';
import { personalInfo } from '@/constants/personalInfo';

function About() {
  return (
    <AnimatedSection id="about" className="py-20 sm:py-24">
      <Container>
        <div className="space-y-12">
          <SectionHeader
            eyebrow="About"
            title="Professional background with a frontend-first mindset."
            description="I focus on building user interfaces that feel premium, stay maintainable, and support real product goals."
          />

          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <Card className="space-y-6">
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/75">Who I am</p>
              <p className="text-base leading-8 text-slate-300 sm:text-lg">{personalInfo.aboutSummary}</p>
              <div className="grid gap-4 sm:grid-cols-3">
                {personalInfo.stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="space-y-6">
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/75">Focus areas</p>
              <div className="space-y-4">
                {personalInfo.highlights.map((highlight) => (
                  <div key={highlight} className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-cyan-300" />
                    <span className="text-sm text-slate-200">{highlight}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-cyan-300/15 bg-cyan-300/10 p-4 text-sm leading-7 text-cyan-50">
                Education: {personalInfo.education}
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </AnimatedSection>
  );
}

export default About;