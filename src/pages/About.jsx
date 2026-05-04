import Container from '@/components/common/Container';
import PageHeader from '@/components/common/PageHeader';
import AnimatedSection from '@/components/common/AnimatedSection';
import Card from '@/components/ui/Card';
import StatCard from '@/components/cards/StatCard';
import profileImage from '@/assets/images/profile.jpg';
import codingIllustration from '@/assets/illustrations/coding-illustration.svg';
import { personalInfo } from '@/constants/personalInfo';
import { achievements } from '@/data/achievements';

function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Me"
        title="About Me"
        description={personalInfo.aboutBio}
        illustration={codingIllustration}
      />

      <AnimatedSection className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <Card className="overflow-hidden p-0">
              <img src={profileImage} alt="Md Rakibul Islam portrait" className="h-full min-h-[420px] w-full object-cover object-top" />
            </Card>

            <Card className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/75">Who I am</p>
                <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">{personalInfo.aboutSummary}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {personalInfo.aboutHighlights.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-200">
                    {item}
                  </div>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {achievements.slice(0, 2).map((item) => (
                  <StatCard key={item.label} {...item} />
                ))}
              </div>
            </Card>
          </div>
        </Container>
      </AnimatedSection>
    </>
  );
}

export default About;