import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { QuizBlock } from "../types";

type Props = {
  block: QuizBlock;
};

export default function QuizBlockRenderer({ block }: Props) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const isCorrect = selectedOption === block.correctOption;

  return (
    <section className="space-y-5 rounded-xl border border-border bg-card p-6">
      <h2 className="text-lg font-semibold">{block.question}</h2>

      <div className="space-y-2">
        {block.options.map((option, index) => {
          const selected = selectedOption === index;

          return (
            <button
              key={index}
              onClick={() => {
                if (!submitted) setSelectedOption(index);
              }}
              disabled={submitted}
              className={`w-full rounded-lg border p-4 text-left text-sm transition-colors ${
                selected
                  ? "border-primary bg-accent"
                  : "border-border hover:bg-accent/50"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {!submitted ? (
        <Button
          onClick={() => setSubmitted(true)}
          disabled={selectedOption === null}
        >
          Check Answer
        </Button>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center gap-2 font-medium">
            {isCorrect ? (
              <>
                <CheckCircle2 className="text-green-500" size={18} />
                <span className="text-green-500">Correct!</span>
              </>
            ) : (
              <>
                <XCircle className="text-destructive" size={18} />
                <span className="text-destructive">Not quite. Try again!</span>
              </>
            )}
          </div>

          <p className="text-sm text-muted-foreground">
            {block.explanation}
          </p>

          <Button
            variant="outline"
            onClick={() => {
              setSelectedOption(null);
              setSubmitted(false);
            }}
          >
            Try Again
          </Button>
        </div>
      )}
    </section>
  );
}