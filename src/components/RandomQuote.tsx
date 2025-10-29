import { useState } from "react";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { generateQuote } from "../services/ai";

interface RandomQuoteProps {
  onBack: () => void;
}

interface Quote {
  text: string;
  author: string;
}

// локальний fallback на випадок помилки або відсутності ключа
const quotes: Quote[] = [
  { text: "Навіть короткий крок уперед змінює напрямок життя.", author: "AI" },
];

export function RandomQuote({ onBack }: RandomQuoteProps) {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = async () => {
    setIsAnimating(true);
    setError(null);
    try {
      const aiQuote = await generateQuote();
      setQuote(aiQuote);
    } catch (e: any) {
      setError(e?.message || "Помилка генерації цитати");
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setQuote(randomQuote);
    } finally {
      setTimeout(() => setIsAnimating(false), 400);
    }
  };

  return (
    <div className="min-h-screen flex flex-col p-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-white hover:text-white/80 transition-colors mb-8"
      >
        <ArrowLeft className="w-5 h-5" />
        Назад
      </button>

      <div className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto w-full">
        <h1 className="text-white text-center mb-8">
          Генератор випадкових цитат
        </h1>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 w-full shadow-2xl">
          {quote && (
            <div
              className={`bg-zinc-900 border-2 border-orange-500 rounded-2xl p-8 mb-6 transition-all duration-500 ${isAnimating ? "scale-95 opacity-50" : "scale-100 opacity-100"}`}
            >
              <div className="mb-4">
                <svg
                  className="w-12 h-12 text-orange-500 mb-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                </svg>
              </div>
              <p className="text-gray-200 text-xl mb-6 italic leading-relaxed">
                {quote.text}
              </p>
              <p className="text-orange-500">
                — {quote.author}
              </p>
            </div>
          )}

          {error && (
            <div className="text-red-300 text-sm mb-3">{error}</div>
          )}
          <button
            onClick={generate}
            className="w-full bg-orange-500 text-black px-8 py-4 rounded-xl hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
          >
            <RefreshCw
              className={`w-5 h-5 ${isAnimating ? "animate-spin" : ""}`}
            />
            {quote ? "Інша цитата" : "Показати цитату"}
          </button>
        </div>
      </div>
    </div>
  );
}