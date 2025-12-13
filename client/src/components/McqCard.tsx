import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type MCQ = {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
};

export default function McqCard({ mcq, index }: { mcq: MCQ; index: number }) {
  return (
    <Card className="rounded-2xl shadow-md">
      <CardHeader>
        <CardTitle className="text-lg">
          Q{index + 1}. {mcq.question}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        <ul className="space-y-2">
          {mcq.options.map((opt, i) => (
            <li
              key={i}
              className="border rounded-md p-2 hover:bg-gray-50"
            >
              {opt}
            </li>
          ))}
        </ul>

        <div className="pt-2">
          <p className="font-semibold text-green-600">
            ✔ Correct Answer: {mcq.answer}
          </p>
          <p className="text-sm text-gray-600 mt-1">
            {mcq.explanation}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
