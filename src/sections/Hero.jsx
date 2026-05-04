import { motion } from 'framer-motion';
import { FaArrowRight, FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import AnimatedSection from '@/components/common/AnimatedSection';
import Button from '@/components/common/Button';
import Container from '@/components/common/Container';
import { personalInfo } from '@/constants/personalInfo';
import { socialLinks } from '@/constants/socialLinks';
import profileImage from '@/assets/images/profile.jpg';
import { staggerContainer, staggerItem } from '@/utils/animationVariants';

const iconMap = {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
};

function Hero() {
  return (
    <AnimatedSection id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pt-44 lg:pb-28">
      <Container>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div variants={staggerItem} className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-300/15 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              Available for frontend opportunities
            </div>

            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.34em] text-cyan-300/70">{personalInfo.role}</p>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl">
                Crafting premium digital experiences for modern products.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{personalInfo.bio}</p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button href="#projects" variant="primary">
                View Projects
                <FaArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#contact" variant="secondary">
                Contact Me
              </Button>
            </div>

            <div className="flex flex-wrap gap-4">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon] ?? null;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={link.label}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:-translate-y-1 hover:border-cyan-300/25 hover:bg-cyan-300/10 hover:text-cyan-100"
                  >
                    {Icon ? <Icon className="h-4 w-4" /> : null}
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div variants={staggerItem} className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-cyan-300/15 via-transparent to-blue-400/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl">
              <img src={profileImage} alt="Md Rakibul Islam portrait" className="h-[420px] w-full rounded-[1.5rem] object-cover object-top sm:h-[520px]" />

              <div className="absolute bottom-6 left-6 right-6 grid gap-3 sm:grid-cols-3">
                {personalInfo.stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/10 bg-slate-950/75 px-4 py-3 backdrop-blur-xl">
                    <p className="text-lg font-semibold text-white">{stat.value}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </AnimatedSection>
  );
}

export default Hero;