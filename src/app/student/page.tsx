"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";
interface User {
  name: string;
  email: string;
  prn: number;
  semister: number;
  student: Student;
}
interface Student {
  prn: number;
  semister: number;
  user: User;
}

const Page = () => {
  const [user, setUser] = useState<User|null>(null);

  useEffect(() => {
    const getdata = async () => {
      try {
        const res = await axios.get("/api/getprofile");
        setUser(res.data);
      } catch (error) {
        console.log(error, "error while fetch student data");
      }
    };

    getdata();
  }, []);

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen text-lg">
        <p>Loading...</p>
      </div>
      
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-semibold text-gray-800 mb-4">
          Student Profile
        </h1>

        {/* Profile Details */}
        <div className="space-y-3 text-gray-700 text-base">
          <p>
            <span className="font-semibold">Name:</span> {user.name}
          </p>
          <p>
            <span className="font-semibold">Email:</span> {user.email}
          </p>
          <p>
            <span className="font-semibold">PRN:</span> {user.student.prn}
          </p>
          <p>
            <span className="font-semibold">Semester:</span> {user.student.semister}
          </p>
          

          {/* Hidden fields (optional) */}
          {/* <p><span className="font-semibold">ID:</span> {user.id}</p>
          <p><span className="font-semibold">User ID:</span> {user.userid}</p>
          <p><span className="font-semibold">Password:</span> {user.password}</p> */}
        </div>

        {/* Button */}
        <div className="mt-6">
          <button
            onClick={() => (window.location.href = `/student/feedback?semister=${user.student.semister}`)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg py-2 rounded-lg transition-all"
          >
            Give Feedback
          </button>
        </div>
      </div>
    </div>
  );
};

export default Page;
