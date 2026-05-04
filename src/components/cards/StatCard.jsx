import Card from '@/components/ui/Card';

function StatCard({ label, value }) {
  return (
    <Card className="p-5">
      <p className="text-3xl font-bold text-white">{value}</p>
      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
    </Card>
  );
}

export default StatCard;