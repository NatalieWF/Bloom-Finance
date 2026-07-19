import { TrendingUp, TrendingDown } from 'lucide-react';

interface ExpenseCardProps {
  title: string;
  amount: number;
  change?: number;
  icon?: React.ReactNode;
  color?: 'primary' | 'secondary' | 'accent';
}

export function ExpenseCard({ title, amount, change, icon, color = 'primary' }: ExpenseCardProps) {
  const colorClasses = {
    primary: 'bg-gradient-to-br from-primary to-primary/80',
    secondary: 'bg-gradient-to-br from-secondary to-secondary/80',
    accent: 'bg-gradient-to-br from-accent to-accent/80'
  };

  return (
    <div className={`${colorClasses[color]} rounded-2xl p-6 text-white shadow-lg hover:scale-105 transition-transform`}>
      <div className="flex items-start justify-between mb-4">
        <div className="text-white/80">{title}</div>
        {icon && <div className="text-white/80">{icon}</div>}
      </div>
      <div className="mb-2">
        <div className="text-3xl">R$ {amount.toFixed(2)}</div>
      </div>
      {change !== undefined && (
        <div className="flex items-center gap-1 text-sm text-white/90">
          {change >= 0 ? (
            <>
              <TrendingUp className="w-4 h-4" />
              +{change}%
            </>
          ) : (
            <>
              <TrendingDown className="w-4 h-4" />
              {change}%
            </>
          )}
          <span className="text-white/70 ml-1">vs mês anterior</span>
        </div>
      )}
    </div>
  );
}
