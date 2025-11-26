"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
const Page = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "STUDENT",
    semister: "",
    prn: "",
  });
const router = useRouter();
  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const register = async (e: any) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/newuser", form);
      alert("User registered successfully"); 
      setForm({
        name: "",
        email: "",
        password: "",
        role: "STUDENT",
        semister: "",
        prn: "",
      }) 
      router.push("/login");
      console.log(res);
    } catch (error) {
      console.log("Error while sending data", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Register User
        </h2>

        <form onSubmit={register} className="space-y-4">

          {/* Name */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">
              Name
            </label>
            <input
              type="text"
              name="name"
              onChange={handleChange}
              value={form.name}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Enter name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">
              Email
            </label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              value={form.email}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="example@gmail.com"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1 font-medium">
              Password
            </label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              value={form.password}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="example@gmail.com"
            />
          </div>

          {/* Role */}
          {/* <div>
            <label className="block text-gray-700 mb-1 font-medium">
              Role
            </label>
            <select
              name="role"
              onChange={handleChange}
              value={form.role}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none bg-white"
            >
              <option value="">Select Role</option>
              <option value="STUDENT">STUDENT</option>
              
            </select>
          </div> */}

          {/* Student Fields */}
          {form.role === "STUDENT" && (
            <>
              {/* Semester */}
              <div>
                <label className="block text-gray-700 mb-1 font-medium">
                  Semester
                </label>
                <input
                  type="text"
                  name="semister"
                  onChange={handleChange}
                  value={form.semister}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                  placeholder="Enter semester"
                />
              </div>

              {/* PRN */}
              <div>
                <label className="block text-gray-700 mb-1 font-medium">
                  PRN
                </label>
                <input
                  type="text"
                  name="prn"
                  onChange={handleChange}
                  value={form.prn}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                  placeholder="Enter PRN"
                
                />
              </div>
            </>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition-all"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Page;
