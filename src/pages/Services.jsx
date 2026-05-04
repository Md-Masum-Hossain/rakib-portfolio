import Container from '@/components/common/Container';
import PageHeader from '@/components/common/PageHeader';
import AnimatedSection from '@/components/common/AnimatedSection';
import ServiceCard from '@/components/cards/ServiceCard';
import { services } from '@/constants/services';

function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Services"
        description="I can help create clean, responsive, and modern web interfaces for personal, academic, and small business needs."
      />

      <AnimatedSection className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </Container>
      </AnimatedSection>
    </>
  );
}

export default Services;