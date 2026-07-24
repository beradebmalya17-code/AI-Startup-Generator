"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";


export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);



  const login = async () => {

    if (!email || !password) {
      setMessage("Please fill all fields");
      return;
    }


    try {

      setLoading(true);
      setMessage("");


      const res = await fetch("/api/login", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          email,
          password,
        }),

      });



      const data = await res.json();



      if (res.ok) {

        setMessage("Login successful 🚀");


        setTimeout(() => {

          router.push("/dashboard");

        }, 1000);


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
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-black">


      <div className="absolute -top-40 left-10 h-96 w-96 rounded-full bg-blue-500/20 blur-[150px]" />

      <div className="absolute bottom-0 right-0 h-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="absolute top-1/2 left-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/10 blur-[170px]" />



      <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_0_70px_rgba(59,130,246,0.25)] backdrop-blur-xl">


        <h1 className="text-center text-5xl font-extrabold text-white">
          Welcome Back 👋
        </h1>


        <p className="mt-3 text-center text-lg text-gray-300">
          Login to continue your AI Startup Journey
        </p>



        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          className="mt-10 w-full rounded-2xl border border-white/10 bg-white/10 p-4 text-lg text-white outline-none focus:border-blue-500"
        />



        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          className="mt-5 w-full rounded-2xl border border-white/10 bg-white/10 p-4 text-lg text-white outline-none focus:border-blue-500"
        />



        <button
          onClick={login}
          disabled={loading}
          className="mt-8 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 py-4 text-lg font-bold text-white transition hover:scale-105 disabled:opacity-50"
        >

          {loading ? "Logging in..." : "🚀 Login"}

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

          Don't have an account?{" "}

          <a
            href="/signup"
            className="font-semibold text-blue-400 hover:text-blue-300"
          >
            Sign Up
          </a>

        </p>


      </div>


    </main>
  );
}