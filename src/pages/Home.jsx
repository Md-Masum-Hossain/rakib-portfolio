import { motion } from 'framer-motion';
import { FaArrowRight, FaEnvelope, FaFacebookF, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import Button from '@/components/common/Button';
import Container from '@/components/common/Container';
import SectionHeader from '@/components/common/SectionHeader';
import AnimatedSection from '@/components/common/AnimatedSection';
import ProjectCard from '@/components/cards/ProjectCard';
import StatCard from '@/components/cards/StatCard';
import { projects } from '@/constants/projects';
import { personalInfo } from '@/constants/personalInfo';
import { achievements } from '@/data/achievements';
import profileImage from '@/assets/images/profile.jpg';
import { socialLinks } from '@/constants/socialLinks';

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  email: FaEnvelope,
};

function Home() {
  return (
    <>
      <section className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-3 rounded-full border border-cyan-300/15 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
                Available for frontend opportunities
              </div>

              <div className="space-y-5">
                <p className="text-sm uppercase tracking-[0.34em] text-cyan-300/70">{personalInfo.role}</p>
                <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl">
                  {personalInfo.heroHeadline}
                </h1>
                <h2 className="max-w-2xl text-xl font-semibold text-cyan-100 sm:text-2xl">{personalInfo.heroSubheadline}</h2>
                <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{personalInfo.heroDescription}</p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button to="/projects" variant="primary">
                  View Projects
                  <FaArrowRight className="h-4 w-4" />
                </Button>
                <Button to="/contact" variant="secondary">
                  Hire Me
                </Button>
              </div>

              <div className="flex flex-wrap gap-3">
                {socialLinks.map((link) => {
                  const Icon = iconMap[link.icon];
                  if (!Icon) {
                    return null;
                  }

                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={link.label}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:-translate-y-1 hover:border-cyan-300/25 hover:bg-cyan-300/10 hover:text-cyan-100"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="relative"
            >
              <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-cyan-300/20 blur-3xl" />
              <div className="absolute -bottom-10 right-6 h-32 w-32 rounded-full bg-blue-400/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl">
                <img src={profileImage} alt="Md Rakibul Islam portrait" className="h-[480px] w-full rounded-[1.5rem] object-cover object-top sm:h-[560px]" />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      <AnimatedSection className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {achievements.map((item) => (
              <StatCard key={item.label} {...item} />
            ))}
          </div>
        </Container>
      </AnimatedSection>

      <AnimatedSection className="py-20 sm:py-24">
        <Container>
          <div className="space-y-12">
            <SectionHeader
              eyebrow="Featured Projects"
              title="A selection of polished case studies and demo products."
              description="These featured projects show the kind of work I enjoy building: responsive, modular, and clearly structured for real-world use."
            />

            <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {projects.slice(0, 3).map((project) => (
                <ProjectCard key={project.slug} {...project} />
              ))}
            </div>
          </div>
        </Container>
      </AnimatedSection>
    </>
  );
}

export default Home;