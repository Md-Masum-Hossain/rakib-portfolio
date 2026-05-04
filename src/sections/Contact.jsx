import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { FaEnvelope, FaLocationDot, FaPhone } from 'react-icons/fa6';
import AnimatedSection from '@/components/common/AnimatedSection';
import Button from '@/components/common/Button';
import Card from '@/components/ui/Card';
import Container from '@/components/common/Container';
import SectionHeader from '@/components/common/SectionHeader';
import { personalInfo } from '@/constants/personalInfo';
import { contactSchema } from '@/utils/validationSchema';

function Contact() {
  const [status, setStatus] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => window.setTimeout(resolve, 700));
    setStatus({
      type: 'success',
      message: 'Thanks for reaching out. This is a demo submission and your message has been prepared successfully.',
    });
    reset();
  };

  return (
    <AnimatedSection id="contact" className="py-20 sm:py-24">
      <Container>
        <div className="space-y-12">
          <SectionHeader
            eyebrow="Contact"
            title="Let’s discuss your next product or frontend build."
            description="Use the form below to send a demo message. The form includes validation, polished feedback, and a success state."
          />

          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <Card className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/75">Direct contact</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">Reach me through any preferred channel.</h3>
              </div>

              <div className="space-y-4 text-sm text-slate-300">
                <a href={`mailto:${personalInfo.email}`} className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-4 transition hover:bg-white/8">
                  <FaEnvelope className="mt-1 h-4 w-4 text-cyan-300" />
                  <span>{personalInfo.email}</span>
                </a>
                <a href={`tel:${personalInfo.phone}`} className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-4 transition hover:bg-white/8">
                  <FaPhone className="mt-1 h-4 w-4 text-cyan-300" />
                  <span>{personalInfo.phone}</span>
                </a>
                <div className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-4">
                  <FaLocationDot className="mt-1 h-4 w-4 text-cyan-300" />
                  <span>{personalInfo.location}</span>
                </div>
              </div>
            </Card>

            <Card className="space-y-6">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-slate-200">
                      Full name
                    </label>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      {...register('name')}
                      className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/40 focus:ring-2 focus:ring-cyan-300/20"
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name ? <p className="text-xs text-rose-300">{errors.name.message}</p> : null}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-slate-200">
                      Email address
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      {...register('email')}
                      className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/40 focus:ring-2 focus:ring-cyan-300/20"
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email ? <p className="text-xs text-rose-300">{errors.email.message}</p> : null}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-slate-200">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    {...register('subject')}
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/40 focus:ring-2 focus:ring-cyan-300/20"
                    placeholder="Project inquiry"
                    aria-invalid={Boolean(errors.subject)}
                  />
                  {errors.subject ? <p className="text-xs text-rose-300">{errors.subject.message}</p> : null}
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-slate-200">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows="6"
                    {...register('message')}
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/40 focus:ring-2 focus:ring-cyan-300/20"
                    placeholder="Tell me about your project, timeline, or idea."
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message ? <p className="text-xs text-rose-300">{errors.message.message}</p> : null}
                </div>

                <Button type="submit" variant="primary" className="w-full justify-center" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>

              {status ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-2xl border px-4 py-4 text-sm ${status.type === 'success' ? 'border-emerald-300/20 bg-emerald-300/10 text-emerald-50' : 'border-rose-300/20 bg-rose-300/10 text-rose-50'}`}
                >
                  {status.message}
                </motion.div>
              ) : null}
            </Card>
          </div>
        </div>
      </Container>
    </AnimatedSection>
  );
}

export default Contact;