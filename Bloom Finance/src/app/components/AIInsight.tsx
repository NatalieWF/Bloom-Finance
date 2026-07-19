import { Lightbulb, TrendingDown } from 'lucide-react';

interface AIInsightProps {
  insight: string;
  type?: 'tip' | 'warning';
}

export function AIInsight({ insight, type = 'tip' }: AIInsightProps) {
  return (
    <div className={`p-5 rounded-2xl border-2 ${
      type === 'tip'
        ? 'bg-secondary/5 border-secondary/30'
        : 'bg-accent/5 border-accent/30'
    }`}>
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-xl ${
          type === 'tip'
            ? 'bg-secondary/20 text-secondary'
            : 'bg-accent/20 text-accent'
        }`}>
          {type === 'tip' ? (
            <Lightbulb className="w-5 h-5" />
          ) : (
            <TrendingDown className="w-5 h-5" />
          )}
        </div>
        <div className="flex-1">
          <div className="font-medium text-foreground mb-1">
            {type === 'tip' ? 'Dica da IA' : 'Atenção'}
          </div>
          <div className="text-muted-foreground">{insight}</div>
        </div>
      </div>
    </div>
  );
}
