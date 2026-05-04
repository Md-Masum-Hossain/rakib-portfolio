import AnimatedSection from '@/components/common/AnimatedSection';
import Container from '@/components/common/Container';
import SectionHeader from '@/components/common/SectionHeader';
import ServiceCard from '@/components/ui/ServiceCard';
import { services } from '@/constants/services';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/utils/animationVariants';

function Services() {
  return (
    <AnimatedSection id="services" className="py-20 sm:py-24">
      <Container>
        <div className="space-y-12">
          <SectionHeader
            eyebrow="Services"
            title="Focused frontend services with an industry-grade approach."
            description="Each service is shaped around architecture, usability, and maintainability so the output can scale with the product."
          />

          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <motion.div key={service.title} variants={staggerItem}>
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </AnimatedSection>
  );
}

export default Services;