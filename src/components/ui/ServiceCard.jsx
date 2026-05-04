import { motion } from 'framer-motion';
import { FaCubes, FaLayerGroup, FaLaptopCode, FaRocket } from 'react-icons/fa6';
import Card from '@/components/ui/Card';

const iconMap = {
  FaLayerGroup,
  FaLaptopCode,
  FaRocket,
  FaCubes,
};

function ServiceCard({ title, description, icon, highlights = [] }) {
  const Icon = iconMap[icon] ?? FaCubes;

  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
      <Card className="h-full">
        <div className="flex h-full flex-col gap-5">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-300">
            <Icon className="h-6 w-6" />
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <p className="text-sm leading-7 text-slate-300">{description}</p>
          </div>
          {highlights.length ? (
            <ul className="mt-auto space-y-2 text-sm text-slate-300">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Card>
    </motion.div>
  );
}

export default ServiceCard;