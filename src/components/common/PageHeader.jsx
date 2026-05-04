import { motion } from 'framer-motion';
import Button from '@/components/common/Button';
import Container from '@/components/common/Container';
import { fadeInUp, staggerContainer, staggerItem } from '@/utils/animationVariants';

function PageHeader({ eyebrow, title, description, actions = [], illustration }) {
  return (
    <Container className="pt-28 sm:pt-32 lg:pt-36">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <motion.div variants={staggerItem} className="space-y-6">
          {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300/75">{eyebrow}</p> : null}
          <motion.h1 variants={fadeInUp} className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </motion.h1>
          {description ? <motion.p variants={fadeInUp} className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{description}</motion.p> : null}

          {actions.length ? (
            <div className="flex flex-wrap gap-4">
              {actions.map((action) => {
                const { label, ...buttonProps } = action;

                return (
                  <Button key={label} {...buttonProps}>
                    {label}
                  </Button>
                );
              })}
            </div>
          ) : null}
        </motion.div>

        {illustration ? (
          <motion.div variants={staggerItem} className="relative flex justify-center lg:justify-end">
            <div className="absolute inset-6 rounded-[2rem] bg-cyan-300/10 blur-3xl" />
            <img src={illustration} alt="Page illustration" className="relative w-full max-w-xl drop-shadow-[0_40px_90px_rgba(2,6,23,0.6)]" />
          </motion.div>
        ) : null}
      </motion.div>
    </Container>
  );
}

export default PageHeader;