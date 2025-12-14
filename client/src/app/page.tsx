"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Dropzone from "react-dropzone";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

const formSchema = z.object({
  file: z.any(),
  numQuestions: z.number().min(1).max(50),
  difficulty: z.enum(["easy", "medium", "hard"]),
});

type FormValues = z.infer<typeof formSchema>;

export default function Home() {
  const router = useRouter();

  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
  // const BASE_URL = "http://localhost:8000";

  const [fileName, setFileName] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      numQuestions: 5,
      difficulty: "medium",
    },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      const formData = new FormData();
      formData.append("file", data.file);
      formData.append("num_questions", String(data.numQuestions));
      formData.append("difficulty", data.difficulty);

      const response = await fetch(`${BASE_URL}/generate-mcq`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to generate MCQs");
      }

      const result = await response.json();
      
      // const mcqs = JSON.parse(result.mcqs);

      localStorage.setItem("mcqs", JSON.stringify(result.mcqs));

      router.push("/mcqs");
    } catch (err) {
      console.error("Error generating MCQs:", err);
    }
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-center p-6 bg-gray-100">
      <Card className="max-w-xl w-full shadow-lg border rounded-2xl">
        <CardHeader>
          <CardTitle className="text-center text-xl font-semibold">
            📄 AI MCQ Generator
          </CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* File Upload */}
            <div className="border border-gray-300 rounded-md p-4 bg-white">
              <Label>Upload File (.txt)</Label>
              <Dropzone
                accept={{
                  // "application/pdf": [],
                  "text/plain": [],
                  // "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [],
                }}
                onDrop={(acceptedFiles) => {
                  setValue("file", acceptedFiles[0]);
                  setFileName(acceptedFiles[0].name);
                }}
              >
                {({ getRootProps, getInputProps }) => (
                  <div
                    {...getRootProps()}
                    className="mt-2 border border-dashed border-gray-400 p-4 rounded-md text-center cursor-pointer hover:bg-gray-50"
                  >
                    <input {...getInputProps()} />
                    {fileName ? (
                      <p className="text-green-600 font-semibold">{fileName}</p>
                    ) : (
                      <p className="text-gray-500">
                        Drag and drop or click to upload TXT
                      </p>
                    )}
                  </div>
                )}
              </Dropzone>
            </div>

            {/* Number of Questions */}
            <div>
              <Label>Number of Questions</Label>
              <Input
                type="number"
                {...register("numQuestions", { valueAsNumber: true })}
                className="mt-2"
              />
            </div>

            {/* Difficulty Level */}
            <div>
              <Label>Difficulty</Label>
              <Select
                onValueChange={(value) => setValue("difficulty", value as any)}
                defaultValue="medium"
              >
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Submit */}
            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Processing..." : "Generate MCQs"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
