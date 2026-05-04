import { Link } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';
import Card from '@/components/ui/Card';
import Button from '@/components/common/Button';

function ProjectCard({ title, slug, description, techStack, demoImage, fallbackImage, liveLink, githubLink, category }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  const imageSources = [demoImage, fallbackImage].filter(Boolean);
  const finalFallbackImage =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0f172a" />
            <stop offset="100%" stop-color="#1e293b" />
          </linearGradient>
        </defs>
        <rect width="1200" height="630" fill="url(#g)" />
        <rect x="80" y="70" width="1040" height="490" rx="34" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
        <circle cx="180" cy="170" r="44" fill="#22d3ee" fill-opacity="0.14" />
        <rect x="258" y="146" width="360" height="22" rx="11" fill="rgba(255,255,255,0.28)" />
        <rect x="258" y="188" width="520" height="16" rx="8" fill="rgba(255,255,255,0.14)" />
        <rect x="180" y="280" width="840" height="18" rx="9" fill="rgba(255,255,255,0.12)" />
        <rect x="180" y="320" width="760" height="18" rx="9" fill="rgba(255,255,255,0.12)" />
        <rect x="180" y="360" width="640" height="18" rx="9" fill="rgba(255,255,255,0.12)" />
        <rect x="180" y="434" width="180" height="48" rx="24" fill="#22d3ee" fill-opacity="0.18" />
      </svg>
    `);

  const currentImage = imageSources[imageIndex] || finalFallbackImage;

  const handleImageError = () => {
    setImageLoaded(false);

    setImageIndex((currentIndex) => {
      if (currentIndex < imageSources.length - 1) {
        return currentIndex + 1;
      }

      return currentIndex;
    });
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  return (
    <motion.article whileHover={{ y: -6 }} transition={{ duration: 0.25 }} className="h-full">
      <Card className="flex h-full flex-col overflow-hidden p-0">
        <Link to={`/projects/${slug}`} className="relative overflow-hidden border-b border-white/10 bg-slate-900">
          {!imageLoaded && (
            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800" aria-hidden="true" />
          )}

          <img
            src={currentImage}
            alt={`${title} preview - ${category}`}
            className={`h-56 w-full object-cover transition-all duration-500 ${imageLoaded ? 'opacity-100 hover:scale-110' : 'opacity-0'}`}
            loading="lazy"
            onLoad={handleImageLoad}
            onError={handleImageError}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" aria-hidden="true" />
        </Link>

        <div className="flex h-full flex-col gap-5 p-6">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/75">{category}</p>
            <h3 className="text-2xl font-semibold text-white">{title}</h3>
            <p className="text-sm leading-7 text-slate-300">{description}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap gap-3">
            <Button to={`/projects/${slug}`} variant="primary" className="flex-1 min-w-36 justify-center">
              View Details
            </Button>
            <Button href={liveLink} variant="secondary" className="flex-1 min-w-36 justify-center">
              <FaArrowUpRightFromSquare className="h-4 w-4" />
              Live Demo
            </Button>
            <Button href={githubLink} variant="ghost" className="flex-1 min-w-36 justify-center">
              <FaGithub className="h-4 w-4" />
              GitHub
            </Button>
          </div>
        </div>
      </Card>
    </motion.article>
  );
}

export default ProjectCard;