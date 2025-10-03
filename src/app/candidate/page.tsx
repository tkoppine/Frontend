"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import QuestionCard from "./components/QuestionCard";

interface Question {
  questionId: number;
  title: string;
  tags: string;
  description: string;
  signature: string;
}

export default function CandidatePage() {
  const [questions, setQuestions] = useState<Question[]>([]);

  useEffect(() => {
    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/questions`)
      .then((res) => setQuestions(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Candidate Coding Test</h1>

      {questions.length === 0 ? (
        <p>Loading questions...</p>
      ) : (
        questions.map((q) => <QuestionCard key={q.questionId} question={q} />)
      )}
    </div>
  );
}
