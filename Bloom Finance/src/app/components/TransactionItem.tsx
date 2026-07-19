import { Coffee, ShoppingBag, Utensils, Film, Car, Home, Heart, Briefcase } from 'lucide-react';

interface Transaction {
  id: string;
  description: string;
  category: string;
  amount: number;
  date: string;
}

interface TransactionItemProps {
  transaction: Transaction;
}

const categoryIcons: Record<string, React.ReactNode> = {
  'Alimentação': <Utensils className="w-5 h-5" />,
  'Café': <Coffee className="w-5 h-5" />,
  'Compras': <ShoppingBag className="w-5 h-5" />,
  'Lazer': <Film className="w-5 h-5" />,
  'Transporte': <Car className="w-5 h-5" />,
  'Casa': <Home className="w-5 h-5" />,
  'Saúde': <Heart className="w-5 h-5" />,
  'Trabalho': <Briefcase className="w-5 h-5" />
};

const categoryColors: Record<string, string> = {
  'Alimentação': 'bg-accent/10 text-accent border-accent/30',
  'Café': 'bg-primary/10 text-primary border-primary/30',
  'Compras': 'bg-secondary/10 text-secondary border-secondary/30',
  'Lazer': 'bg-accent/10 text-accent border-accent/30',
  'Transporte': 'bg-primary/10 text-primary border-primary/30',
  'Casa': 'bg-secondary/10 text-secondary border-secondary/30',
  'Saúde': 'bg-accent/10 text-accent border-accent/30',
  'Trabalho': 'bg-primary/10 text-primary border-primary/30'
};

export function TransactionItem({ transaction }: TransactionItemProps) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-border hover:shadow-md transition-all">
      <div className={`p-3 rounded-xl border ${categoryColors[transaction.category] || 'bg-muted text-muted-foreground border-border'}`}>
        {categoryIcons[transaction.category] || <Briefcase className="w-5 h-5" />}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium text-foreground truncate">{transaction.description}</div>
        <div className="text-sm text-muted-foreground">{transaction.category} • {transaction.date}</div>
      </div>
      <div className="text-foreground shrink-0">
        R$ {transaction.amount.toFixed(2)}
      </div>
    </div>
  );
}
