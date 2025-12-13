import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type MCQ = {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
};

export default function McqCard({ mcq, index }: { mcq: MCQ; index: number }) {
  const [showAnswer, setShowAnswer] = useState<number | null>(null);

  return (
    <Card className="max-w-3xl mx-auto rounded-2xl shadow-md">
      <CardHeader>
        <CardTitle className="text-lg">
          Q{index + 1}. {mcq.question}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-2">
        {mcq.options.map((option, i) => (
          <div key={i} className="border rounded-md p-2 hover:bg-gray-50">
            {option}
          </div>
        ))}

        <Button
          variant="outline"
          onClick={() => setShowAnswer(showAnswer === index ? null : index)}
        >
          {showAnswer === index ? "Hide Answer" : "Show Answer"}
        </Button>

        {showAnswer === index && (
          <div className="bg-green-50 border border-green-300 rounded-md p-3 mt-2">
            <p>
              ✔ Correct Answer: {mcq.answer}
            </p>
            <p className="mt-1 text-sm">
              <strong>Explanation:</strong> {mcq.explanation}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
