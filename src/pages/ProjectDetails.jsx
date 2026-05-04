import { Navigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';
import Container from '@/components/common/Container';
import PageHeader from '@/components/common/PageHeader';
import AnimatedSection from '@/components/common/AnimatedSection';
import Card from '@/components/ui/Card';
import Button from '@/components/common/Button';
import { projects } from '@/constants/projects';

function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  if (!project) {
    return <Navigate to="/404" replace />;
  }

  const handleImageError = () => {
    setImageError(true);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  // Use fallback if primary image fails to load
  const imageSrc = imageError ? project.fallbackImage || project.demoImage : project.demoImage;

  return (
    <>
      <PageHeader
        eyebrow="Project Details"
        title={project.title}
        description={project.description}
        actions={[{ label: 'Back to Projects', to: '/projects', variant: 'secondary' }]}
      />

      <AnimatedSection className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <Card className="relative overflow-hidden p-0 bg-slate-900">
              {/* Loading Skeleton */}
              {!imageLoaded && (
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 z-10" />
              )}

              {/* Project Image */}
              <img
                src={imageSrc}
                alt={`${project.title} preview - ${project.category}`}
                className={`h-full w-full object-cover transition-opacity duration-300 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={handleImageLoad}
                onError={handleImageError}
              />
            </Card>

            <div className="space-y-6">
              <Card className="space-y-4">
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/75">{project.category}</p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Card>

              <Card className="space-y-4">
                <h2 className="text-xl font-semibold text-white">Key Features</h2>
                <ul className="space-y-3 text-sm leading-7 text-slate-300">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-cyan-300" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="space-y-4">
                <h2 className="text-xl font-semibold text-white">Project Links</h2>
                <div className="flex flex-wrap gap-3">
                  <Button href={project.liveLink} variant="primary">
                    <FaArrowUpRightFromSquare className="h-4 w-4" />
                    Live Demo
                  </Button>
                  <Button href={project.githubLink} variant="secondary">
                    <FaGithub className="h-4 w-4" />
                    GitHub
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </AnimatedSection>
    </>
  );
}

export default ProjectDetails;