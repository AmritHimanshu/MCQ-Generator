"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import McqCard from "@/components/McqCard";

type MCQ = {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
};

export default function MCQPage() {
  const [mcqs, setMcqs] = useState<MCQ[]>([]);
  const [showAnswer, setShowAnswer] = useState<number | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("mcqs");
    if (stored) {
      setMcqs(JSON.parse(stored));
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6 space-y-6">
      <h1 className="text-2xl font-bold text-center">
        📝 Generated MCQs
      </h1>

      {mcqs.map((mcq, index) => (
        <McqCard key={index} mcq={mcq} index={index}/>
        // <Card key={index} className="max-w-3xl mx-auto">
        //   <CardHeader>
        //     <h2 className="font-semibold">
        //       Q{index + 1}. {mcq.question}
        //     </h2>
        //   </CardHeader>

        //   <CardContent className="space-y-2">
        //     {mcq.options.map((option, i) => (
        //       <div
        //         key={i}
        //         className="border rounded-md p-2 hover:bg-gray-50"
        //       >
        //         {option}
        //       </div>
        //     ))}

        //     <Button
        //       variant="outline"
        //       onClick={() =>
        //         setShowAnswer(showAnswer === index ? null : index)
        //       }
        //     >
        //       {showAnswer === index ? "Hide Answer" : "Show Answer"}
        //     </Button>

        //     {showAnswer === index && (
        //       <div className="bg-green-50 border border-green-300 rounded-md p-3 mt-2">
        //         <p><strong>Answer:</strong> {mcq.answer}</p>
        //         <p className="mt-1 text-sm">
        //           <strong>Explanation:</strong> {mcq.explanation}
        //         </p>
        //       </div>
        //     )}
        //   </CardContent>
        // </Card>
      ))}
    </div>
  );
}
