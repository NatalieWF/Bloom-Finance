import { useState } from 'react';
import { Wallet, TrendingUp, Calendar } from 'lucide-react';
import { SmartInput } from './components/SmartInput';
import { ExpenseCard } from './components/ExpenseCard';
import { TransactionItem } from './components/TransactionItem';
import { AIInsight } from './components/AIInsight';
import { ExpenseChart } from './components/ExpenseChart';

interface Transaction {
  id: string;
  description: string;
  category: string;
  amount: number;
  date: string;
}

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      description: 'Café da manhã no Starbucks',
      category: 'Café',
      amount: 28.50,
      date: '09 Mai'
    },
    {
      id: '2',
      description: 'Almoço no restaurante',
      category: 'Alimentação',
      amount: 45.00,
      date: '09 Mai'
    },
    {
      id: '3',
      description: 'Cinema com amigos',
      category: 'Lazer',
      amount: 60.00,
      date: '08 Mai'
    },
    {
      id: '4',
      description: 'Uber para o trabalho',
      category: 'Transporte',
      amount: 25.00,
      date: '08 Mai'
    },
    {
      id: '5',
      description: 'Compras no supermercado',
      category: 'Compras',
      amount: 150.00,
      date: '07 Mai'
    },
    {
      id: '6',
      description: 'Consulta médica',
      category: 'Saúde',
      amount: 200.00,
      date: '06 Mai'
    }
  ]);

  const totalExpenses = transactions.reduce((sum, t) => sum + t.amount, 0);

  const categoryData = [
    { name: 'Alimentação', value: 45 + 28.50 },
    { name: 'Lazer', value: 60 },
    { name: 'Saúde', value: 200 },
    { name: 'Compras', value: 150 },
    { name: 'Transporte', value: 25 }
  ];

  const handleNewExpense = (text: string) => {
    const lowerText = text.toLowerCase();
    let amount = 0;
    let category = 'Outros';

    const amountMatch = text.match(/(\d+(?:,\d+)?(?:\.\d+)?)/);
    if (amountMatch) {
      amount = parseFloat(amountMatch[1].replace(',', '.'));
    }

    if (lowerText.includes('café') || lowerText.includes('coffee')) {
      category = 'Café';
    } else if (lowerText.includes('almoço') || lowerText.includes('jantar') || lowerText.includes('restaurante')) {
      category = 'Alimentação';
    } else if (lowerText.includes('cinema') || lowerText.includes('show') || lowerText.includes('diversão')) {
      category = 'Lazer';
    } else if (lowerText.includes('uber') || lowerText.includes('táxi') || lowerText.includes('ônibus')) {
      category = 'Transporte';
    } else if (lowerText.includes('mercado') || lowerText.includes('compras') || lowerText.includes('shopping')) {
      category = 'Compras';
    }

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      description: text,
      category,
      amount,
      date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
    };

    setTransactions([newTransaction, ...transactions]);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-primary rounded-2xl">
              <Wallet className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-foreground">Bloom Finance</h1>
          </div>
          <p className="text-muted-foreground">Gerencie suas finanças de forma inteligente</p>
        </header>

        <SmartInput onSubmit={handleNewExpense} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <ExpenseCard
            title="Total do Mês"
            amount={totalExpenses}
            change={-12}
            icon={<Calendar className="w-5 h-5" />}
            color="primary"
          />
          <ExpenseCard
            title="Maior Categoria"
            amount={200}
            icon={<TrendingUp className="w-5 h-5" />}
            color="secondary"
          />
          <ExpenseCard
            title="Média Diária"
            amount={totalExpenses / 30}
            change={5}
            icon={<Wallet className="w-5 h-5" />}
            color="accent"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <ExpenseChart data={categoryData} />
          </div>
          <div className="space-y-4">
            <AIInsight
              insight="Você economizou 12% em relação ao mês passado! Continue assim e alcance sua meta de economia."
              type="tip"
            />
            <AIInsight
              insight="Seus gastos com Saúde aumentaram 30% este mês. Considere revisar suas despesas médicas."
              type="warning"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-border">
          <h3 className="mb-6 text-foreground">Transações Recentes</h3>
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}