import { useState } from 'react';
import { Sparkles, Send } from 'lucide-react';

interface SmartInputProps {
  onSubmit: (text: string) => void;
}

export function SmartInput({ onSubmit }: SmartInputProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSubmit(input);
      setInput('');
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto mb-8">
      <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-primary/20">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-primary" />
          <h3 className="text-primary">Conte sua despesa</h3>
        </div>
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ex: Gastei 50 reais no café agora"
            className="flex-1 px-4 py-3 bg-input-background rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-accent text-accent-foreground rounded-xl hover:opacity-90 transition-all flex items-center gap-2 shadow-md"
          >
            <Send className="w-4 h-4" />
            Enviar
          </button>
        </form>
      </div>
    </div>
  );
}
