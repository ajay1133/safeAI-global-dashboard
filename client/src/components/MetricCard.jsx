import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
export default function MetricCard({label, value, note, icon: Icon, tone = 'purple', trend}) {
  return <article className="metric-card"><div className="metric-top"><span>{label}</span><div className={`metric-icon ${tone}`}><Icon size={17}/></div></div><strong>{value}</strong><div className="metric-bottom">{trend && <span className={trend > 0 ? 'trend-up' : 'trend-down'}>{trend > 0 ? <ArrowUpRight size={13}/> : <ArrowDownRight size={13}/>} {Math.abs(trend)}%</span>}<span>{note}</span></div></article>;
}
