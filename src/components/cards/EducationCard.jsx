import Card from '@/components/ui/Card';

function EducationCard({ year, title, institution, description }) {
  return (
    <Card className="space-y-3">
      <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/75">{year}</p>
      <h3 className="text-2xl font-semibold text-white">{title}</h3>
      <p className="text-sm font-medium text-cyan-100">{institution}</p>
      <p className="text-sm leading-7 text-slate-300">{description}</p>
    </Card>
  );
}

export default EducationCard;