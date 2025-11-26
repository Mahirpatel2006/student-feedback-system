"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";


interface form{
  id: number,
  question: question[],
  semister: number,
  creatby:number
}

interface question {
  id: number;
  text: string;
}


const Page = () => {
  const [form, setForm] = useState<form|null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const searchParams = useSearchParams();
  const semister = searchParams.get("semister");
console.log(form,"jh");

  useEffect(() => {
    const fetchForm = async () => {
      try {
        const res = await axios.get(`/api/getform?semister=${semister}`);
        const forms = res.data;

        if (forms.length > 0) {
          setForm(forms[0]); 
          setAnswers(new Array(forms[0].question.length).fill("")); 
        }
      } catch (error) {
        console.log("Error fetching form:", error);
      }
    };

    fetchForm();
  }, [semister]);

const [notfound, setnotfound] = useState<boolean>(false);
  const handleAnswerChange = (index: number, value: string) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleSubmit = async () => {
    try {
      // console.log(answers);
      
      const res = await axios.post("/api/submitfeedback", {
        formid: form?.id,
        answers,

      });
setForm(null);
setAnswers([]);
      alert("Feedback submitted successfully!");
    } catch (error) {
      console.log("Error submitting feedback:", error);
      alert("Error submitting feedback!");
    }
  };
useEffect(() => {
  const timer = setTimeout(() => {
    setnotfound(true);
  }, 3000);

  return () => clearTimeout(timer);
}, []);
  if (!form){

    return (
   <div>
    {!notfound ? (
      <div className="flex justify-center items-center h-screen text-xl">
        <p>Loading...</p>
      </div>
    ) : (
      <div className="flex justify-center items-center h-screen text-xl">
        <p>Not Found</p>
      </div>
    )}
  </div>
    );}

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">
          Feedback Form – Semester {semister}
        </h1>

        {form.question.map((q, index) => (
          <div key={q.id} className="mb-5">
            <p className="font-medium text-gray-700 mb-1">
              {index + 1}. {q.text}
            </p>

            <textarea
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              rows={3}
              placeholder="Write your answer..."
              value={answers[index]}
              onChange={(e) => handleAnswerChange(index, e.target.value)}
            ></textarea>
          </div>
        ))}

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-lg transition-all"
        >
          Submit Feedback
        </button>
      </div>
    </div>
  );
};

export default Page;
