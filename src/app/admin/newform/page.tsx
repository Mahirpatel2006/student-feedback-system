"use client";

import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
export default function CreateFeedback() {
  const [semister, setSemister] = useState("");
  const [creatby, setCreatby] = useState(""); 
  const [questions, setQuestions] = useState([""]);

  const handleAddQuestion = () => {
    setQuestions([...questions, ""]);
  };
// console.log(questions);
const router = useRouter();
  const handleChangeQuestion = (i:any, value:any) => {
    const copy = [...questions];
    copy[i] = value;
    setQuestions(copy);
  };

  const handleSubmit = async (e:any) => {
     e.preventDefault();
    try {
      console.log(semister);
      console.log(creatby,questions);
      // console.log(semister);
      
        const res = await axios.post("/api/newform",{
            semister,
            creatby,
            questions
        })
        setCreatby("");
         setQuestions([""]);
        setSemister("");
        
       alert("Form created successfully");
       router.push("/admin")
    } catch (error) {
      
      toast.error("error while creatring form")
        console.log("error while creatring form",error);
        
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Create Feedback Form</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        <input
          type="number"
          placeholder="Semister"
          className="border p-2 w-full"
          value={semister}
          onChange={(e) => setSemister(e.target.value)}
        />

        <input
          type="number"
          placeholder="Admin ID (creatby)"
          className="border p-2 w-full"
          value={creatby}
          onChange={(e) => setCreatby(e.target.value)}
        />

        <div>
          <p className="font-semibold mb-2">Questions</p>
          {questions.map((q, i) => (
            <input
              key={i}
              type="text"
              placeholder={`Question ${i + 1}`}
              className="border p-2 w-full mb-2"
              value={q}
              onChange={(e) => handleChangeQuestion(i, e.target.value)}
            />
          ))}

          <button
            type="button"
            onClick={handleAddQuestion}
            className="mt-2 px-3 py-1 bg-gray-200 rounded"
          >
            + Add Question
          </button>
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Create Form
        </button>
      </form>
    </div>
  );
}
