"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupCard() {

  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);



  const signup = async () => {

    if (!name || !email || !password) {
      setMessage("All fields are required");
      return;
    }


    try {

      setLoading(true);
      setMessage("");


      const res = await fetch("/api/signup", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name,
          email,
          password,
        }),

      });



      const data = await res.json();



      if (res.ok) {

        setMessage("Account created successfully 🚀");


        setTimeout(() => {

          router.push("/login");

        }, 1500);



      } else {

        setMessage(data.error);

      }


    } catch(error) {

      console.error(error);

      setMessage("Something went wrong");


    } finally {

      setLoading(false);

    }

  };



  return (

    <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_0_70px_rgba(59,130,246,0.25)] backdrop-blur-xl">


      <h1 className="text-center text-5xl font-extrabold text-white">
        Create Account 🚀
      </h1>


      <p className="mt-3 text-center text-lg text-gray-300">
        Join AI Startup Generator today
      </p>



      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        className="mt-10 w-full rounded-2xl border border-white/10 bg-white/10 p-4 text-lg text-white placeholder:text-gray-400 outline-none focus:border-blue-500"
      />



      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        className="mt-5 w-full rounded-2xl border border-white/10 bg-white/10 p-4 text-lg text-white placeholder:text-gray-400 outline-none focus:border-blue-500"
      />



      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        className="mt-5 w-full rounded-2xl border border-white/10 bg-white/10 p-4 text-lg text-white placeholder:text-gray-400 outline-none focus:border-blue-500"
      />



      <button

        onClick={signup}

        disabled={loading}

        className="mt-8 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 py-4 text-lg font-bold text-white transition hover:scale-105 disabled:opacity-50"

      >

        {loading
          ? "Creating..."
          : "✨ Create Account"}

      </button>



      {
        message && (

          <p className="mt-5 text-center text-blue-300">
            {message}
          </p>

        )
      }



      <div className="my-7 flex items-center">

        <div className="h-px flex-1 bg-gray-700"></div>

        <span className="mx-4 text-gray-400">
          OR
        </span>

        <div className="h-px flex-1 bg-gray-700"></div>

      </div>



      <button className="w-full rounded-2xl border border-white/10 bg-white/5 py-4 text-lg font-semibold text-white hover:bg-white/10">

        Continue with Google

      </button>



      <p className="mt-8 text-center text-gray-400">

        Already have an account?{" "}

        <a href="/login" className="font-semibold text-blue-400">

          Login

        </a>

      </p>


    </div>

  );

}