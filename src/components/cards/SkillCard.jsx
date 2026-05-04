import Card from '@/components/ui/Card';
import ProgressBar from '@/components/common/ProgressBar';

function SkillCard({ title, description, items }) {
  return (
    <Card className="h-full space-y-5">
      <div>
        <h3 className="text-2xl font-semibold text-white">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <ProgressBar key={item.label} label={item.label} value={item.value} />
        ))}
      </div>
    </Card>
  );
}

export default SkillCard;