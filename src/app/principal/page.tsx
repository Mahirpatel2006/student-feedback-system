"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

interface form {
  id: number;
  semister: number;
  creatby: number;
  feedback:feedbacks[],
  question: questions[];
}
interface questions {
  text:string
}
interface feedbacks {
  formid: number;
  studentid: number;
  answer: string;
}

const Page = () => {
  const [forms, setForms] = useState<form[]>([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await axios.get("/api/getallfeedback");
        console.log("API DATA:", res.data);

        setForms(res.data);  // <-- now storing array of forms
      } catch (error) {
        console.log(error);
      }
    };

    getData();
  }, []);

  return (
    <div className="p-6 space-y-12">

      <h1 className="text-2xl font-bold mb-6">All Forms & Submissions</h1>

      {forms.length === 0 ? (
        <p>No forms found.</p>
      ) : (
        forms.map((form, formIndex) => (
          <div key={formIndex} className="p-6 border rounded-lg bg-white shadow">

            {/* --- FORM HEADER --- */}
            <h2 className="text-xl font-bold mb-2">
              Form ID: {form.id}
            </h2>
            <p><b>Semester:</b> {form.semister}</p>
            <p><b>Created By:</b> {form.creatby}</p>

            {/* -------------------- STUDENTS LIST -------------------- */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3">
                Students Who Submitted This Form
              </h3>

              {form.feedback.length === 0 ? (
                <p>No submissions yet.</p>
              ) : (
                form.feedback.map((fb, fbIndex) => (
                  <div
                    key={fbIndex}
                    className="p-4 border rounded-md shadow bg-gray-50 mb-3"
                  >
                    <h4 className="font-medium">
                      Student ID: {fb.studentid}
                    </h4>

                   
                  </div>
                ))
              )}
            </div>

            {/* -------------------- QUESTION-WISE ANSWERS -------------------- */}
            <div className="mt-10">
              <h3 className="text-lg font-semibold mb-3">
                Question-wise Answers
              </h3>

              {form.question.length === 0 ? (
                <p>No questions available.</p>
              ) : (
                form.question.map((q, qIndex) => (
                  <div
                    key={qIndex}
                    className="p-4 bg-gray-100 border rounded mb-4"
                  >
                    <h4 className="font-semibold">
                      Q{qIndex + 1}. {q.text}
                    </h4>

                    <ul className="list-disc ml-6 mt-2">
                      {form.feedback.map((fb, fbIndex) => (
                        <li key={fbIndex}>
                          {fb.answer[qIndex] || "— No Answer —"}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              )}
            </div>

          </div>
        ))
      )}
    </div>
  );
};

export default Page;
