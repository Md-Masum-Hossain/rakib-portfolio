import { motion } from 'framer-motion';
import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';
import Card from '@/components/ui/Card';
import Button from '@/components/common/Button';

function ProjectCard({ title, description, techStack, demoImage, liveLink, githubLink }) {
  return (
    <motion.article whileHover={{ y: -6 }} transition={{ duration: 0.25 }} className="h-full">
      <Card className="flex h-full flex-col overflow-hidden p-0">
        <div className="overflow-hidden border-b border-white/10">
          <img src={demoImage} alt={`${title} demo preview`} className="h-56 w-full object-cover transition duration-500 hover:scale-105" loading="lazy" />
        </div>

        <div className="flex h-full flex-col gap-5 p-6">
          <div className="space-y-3">
            <h3 className="text-2xl font-semibold text-white">{title}</h3>
            <p className="text-sm leading-7 text-slate-300">{description}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap gap-3">
            <Button href={liveLink} variant="primary" className="flex-1 min-w-36 justify-center">
              <FaArrowUpRightFromSquare className="h-4 w-4" />
              Live Demo
            </Button>
            <Button href={githubLink} variant="secondary" className="flex-1 min-w-36 justify-center">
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