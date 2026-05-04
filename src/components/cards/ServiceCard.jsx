import { FaBug, FaLayerGroup, FaLaptopCode, FaRegWindowMaximize, FaRocket, FaSitemap, FaWandMagicSparkles, FaDatabase } from 'react-icons/fa6';
import Card from '@/components/ui/Card';

const iconMap = {
  layer: FaLayerGroup,
  react: FaLaptopCode,
  responsive: FaRegWindowMaximize,
  landing: FaRocket,
  portfolio: FaWandMagicSparkles,
  dashboard: FaSitemap,
  bug: FaBug,
  backend: FaDatabase,
};

function ServiceCard({ title, description, icon }) {
  const Icon = iconMap[icon] ?? FaLayerGroup;

  return (
    <Card className="h-full">
      <div className="flex h-full flex-col gap-5">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-300">
          <Icon className="h-6 w-6" />
        </div>
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="text-sm leading-7 text-slate-300">{description}</p>
        </div>
      </div>
    </Card>
  );
}

export default ServiceCard;