"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

interface User {
  name: string;
  email: string;
}

interface Student {
  prn: number;
  semister: number;
  user: User;
}

interface Feedback {
  formid: number;
  student: Student;
}

interface Form {
  id: number;
  semister: number;
  feedback: Feedback[];
}

const Page = () => {
  const [forms, setForms] = useState<Form[]>([]);
const [profile, setProfile] = useState<User | null>(null);
  useEffect(() => {
    const fetchTeacherData = async () => {
      try {
        const res = await axios.get("/api/teacherdata");
        console.log("Teacher Data:", res.data);
        const profile = await axios.get("/api/getprofile");
        console.log(profile);
        

        setForms(res.data);
        setProfile(profile.data);
      } catch (error) {
        console.log("Error on teacher page:", error);
      }
    };

    fetchTeacherData();
  }, []);

  return (
    <div className="p-6 space-y-10">
<div>

      <h1>Welcome professor dr.<span className="font-bold">{profile?.name}</span></h1>
      <h1> {profile?.email}</h1>
</div>
      <h1 className="text-2xl font-bold mb-4">Submitted Students (Teacher View)</h1>

      {forms.length === 0 ? (
        <p>No forms found.</p>
      ) : (
        forms.map((form, index) => (
          <div key={index} className="p-5 border rounded-lg bg-white shadow">
            
            {/* Form Header */}
            <h2 className="text-xl font-semibold mb-3">
              Form ID: {form.id} — Semester: {form.semister}
            </h2>

           
            <div className="space-y-3">
              {form.feedback.length === 0 ? (
                <p>No students submitted this form.</p>
              ) : (
                form.feedback.map((fb, fbIndex) => (
                  <div
                    key={fbIndex}
                    className="p-3 border rounded bg-gray-50"
                  >
                    <p><b>Name:</b> {fb.student.user.name}</p>
                    <p><b>PRN:</b> {fb.student.prn}</p>
                    <p><b>Semester:</b> {fb.student.semister}</p>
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
