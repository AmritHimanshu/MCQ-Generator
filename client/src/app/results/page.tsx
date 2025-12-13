"use client";

import McqCard from "@/components/McqCard";
import { Button } from "@/components/ui/button";

const mockMCQs = [
  {
    question: "What is React?",
    options: [
      "A JavaScript library for UI",
      "A database",
      "A programming language",
      "An operating system",
    ],
    answer: "A JavaScript library for UI",
    explanation: "React is a JavaScript library used to build user interfaces.",
  },
  {
    question: "What is useState used for?",
    options: [
      "Handling API calls",
      "Managing state in functional components",
      "Routing",
      "Styling",
    ],
    answer: "Managing state in functional components",
    explanation: "useState allows you to add state to functional components.",
  },
];

export default function ResultsPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        
        <h1 className="text-2xl font-bold text-center">
          🧠 Generated MCQs
        </h1>

        {mockMCQs.map((mcq, index) => (
          <McqCard key={index} mcq={mcq} index={index} />
        ))}

        <div className="flex justify-center gap-4 pt-6">
          <Button variant="outline">⬅ Generate Again</Button>
          <Button>⬇ Download PDF</Button>
        </div>
      </div>
    </div>
  );
}
