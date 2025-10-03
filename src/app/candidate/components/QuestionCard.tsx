"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";
import axios from "axios";

interface Question {
  questionId: number;
  title: string;
  tags: string;
  description: string;
  signature: string;
}

export default function QuestionCard({ question }: { question: Question }) {
  const [code, setCode] = useState(question.signature);
  const [language, setLanguage] = useState("java");
  const [message, setMessage] = useState("");

  const handleLanguageChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value;
    setLanguage(newLang);

    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/questions/${question.questionId}?language=${newLang}`
      );
      setCode(res.data.signature);
    } catch (err) {
      console.error("Error fetching new signature", err);
    }
  };

  const handleSubmit = () => {
    axios
      .post(`${process.env.NEXT_PUBLIC_API_URL}/submit`, {
        questionId: question.questionId,
        code,
        language,
      })
      .then((res) => setMessage(res.data));
  };

  return (
    <div className="border rounded-lg p-4 mb-6 shadow">
      <h2 className="text-lg font-bold mb-2">{question.title}</h2>
      <p className="mb-2">{question.description}</p>
      <p className="text-sm text-gray-500 mb-3">Tags: {question.tags}</p>


      <select
        className="border p-1 mb-2"
        value={language}
        onChange={handleLanguageChange}
      >
        <option value="java">Java</option>
        <option value="python">Python</option>
      </select>


      <Editor
        height="300px"
        language={language}
        value={code}
        onChange={(value) => setCode(value || "")}
      />

      <button
        className="mt-3 px-4 py-2 bg-blue-500 text-white rounded"
        onClick={handleSubmit}
      >
        Run / Submit
      </button>

      {message && <p className="mt-2 text-green-600">{message}</p>}
    </div>
  );
}
