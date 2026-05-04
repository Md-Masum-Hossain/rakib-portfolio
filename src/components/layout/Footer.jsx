import { Link } from 'react-router-dom';
import { FaChevronRight, FaEnvelope, FaFacebookF, FaGithub, FaLinkedinIn, FaLocationDot, FaPhone } from 'react-icons/fa6';
import Container from '@/components/common/Container';
import { navLinks } from '@/constants/navLinks';
import { socialLinks } from '@/constants/socialLinks';
import { services } from '@/constants/services';
import { personalInfo } from '@/constants/personalInfo';

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  email: FaEnvelope,
};

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/8 bg-slate-950/80">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div className="space-y-5">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/75">Let’s build something solid</p>
              <h2 className="mt-3 text-3xl font-bold text-white">Md Rakibul Islam</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-300 sm:text-base">{personalInfo.aboutSummary}</p>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon] ?? null;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={link.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-cyan-300/10 hover:text-cyan-200"
                  >
                    {Icon ? <Icon className="h-4 w-4" /> : null}
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-cyan-300">
                    <FaChevronRight className="h-3 w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Services</h3>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 4).map((service) => (
                <li key={service.title}>
                  <Link to="/services" className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-cyan-300">
                    <FaChevronRight className="h-3 w-3" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <FaEnvelope className="mt-1 h-4 w-4 text-cyan-300" />
                <span>{personalInfo.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <FaPhone className="mt-1 h-4 w-4 text-cyan-300" />
                <span>{personalInfo.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <FaLocationDot className="mt-1 h-4 w-4 text-cyan-300" />
                <span>{personalInfo.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/8 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Md Rakibul Islam. All rights reserved.</p>
          <p>Built with React, Vite, Tailwind CSS, and Framer Motion.</p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;