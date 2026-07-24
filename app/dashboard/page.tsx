"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { useRouter } from "next/navigation";


export default function Dashboard() {


  const router = useRouter();


  const [prompt,setPrompt] = useState("");

  const [result,setResult] = useState("");

  const [loading,setLoading] = useState(false);


  const [user,setUser] = useState<any>(null);

  const [count,setCount] = useState(0);



  useEffect(()=>{

    loadUser();

    loadCount();

  },[]);



  const loadUser = async()=>{

    const res =
      await fetch("/api/user");


    const data =
      await res.json();


    if(data.user){

      setUser(data.user);

    }

  };



  const loadCount = async()=>{

    const res =
      await fetch("/api/startups");


    const data =
      await res.json();


    if(Array.isArray(data)){

      setCount(data.length);

    }

  };




  const generate = async()=>{


    if(!prompt.trim()){

      alert("Please enter your startup idea.");

      return;

    }



    try{


      setLoading(true);

      setResult("");



      const res =
        await fetch("/api/generate",{

          method:"POST",

          headers:{
            "Content-Type":"application/json",
          },

          body:JSON.stringify({

            prompt

          })

        });



      const data =
        await res.json();



      if(res.ok){

        setResult(
          data.result
        );

        loadCount();

      }
      else{

        setResult(
          `❌ ${data.error}`
        );

      }



    }
    catch(error:any){

      setResult(
        `❌ ${error.message}`
      );

    }
    finally{

      setLoading(false);

    }


  };




  const logout = async()=>{


    await fetch(
      "/api/logout",
      {
        method:"POST"
      }
    );


    router.push("/login");


  };





  const copyResult = async()=>{

    await navigator.clipboard.writeText(result);

    alert("Copied!");

  };





  return (

<main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">


{/* Navbar */}

<nav className="border-b border-white/10 bg-slate-950/80 backdrop-blur-md">


<div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">


<h1 className="text-2xl font-bold">

🚀 AI Startup Generator

</h1>



<div className="flex items-center gap-5">


<div className="text-right">

<p className="text-sm text-gray-400">

{user?.email}

</p>


<p className="text-xs text-blue-400">

{count} Startups

</p>


</div>



<button

onClick={logout}

className="rounded-xl bg-red-600 px-5 py-2 hover:bg-red-700"

>

Logout

</button>



<div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 font-bold">

D

</div>


</div>


</div>

</nav>





<div className="mx-auto max-w-7xl px-8 py-10">



<h2 className="text-4xl font-bold">

Welcome Back 👋

</h2>



<p className="mt-2 text-gray-400">

Generate and manage your AI startup ideas.

</p>





<div className="mt-10 grid gap-8 lg:grid-cols-3">



{/* Main */}


<div className="lg:col-span-2 rounded-3xl border border-white/10 bg-white/5 p-8">


<h3 className="text-2xl font-bold">

Describe Your Startup

</h3>




<textarea

rows={8}

value={prompt}

onChange={(e)=>setPrompt(e.target.value)}

placeholder="Example: AI Hospital Management System"

className="mt-6 w-full rounded-2xl border border-white/10 bg-slate-900 p-5 text-white outline-none focus:border-blue-500"

/>





<button

onClick={generate}

disabled={loading}

className="mt-6 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 font-bold disabled:opacity-50"

>

{loading
?
"Generating..."
:
"✨ Generate with AI"}

</button>





{
result &&

<div className="mt-8 rounded-2xl border border-green-500/20 bg-slate-900 p-6">


<div className="flex justify-between mb-5">


<h3 className="text-xl font-bold text-green-400">

AI Generated Startup

</h3>



<button

onClick={copyResult}

className="rounded-lg bg-blue-600 px-4 py-2"

>

Copy

</button>


</div>



<div className="prose prose-invert">

<ReactMarkdown>

{result}

</ReactMarkdown>

</div>



</div>

}





</div>





{/* Sidebar */}


<div className="space-y-6">


<div className="rounded-3xl border border-white/10 bg-white/5 p-6">


<h3 className="text-xl font-bold">

Quick Tips

</h3>


<ul className="mt-4 space-y-3 text-gray-300">

<li>✅ Be specific</li>

<li>✅ Mention target audience</li>

<li>✅ Add AI features</li>

<li>✅ Define revenue model</li>

</ul>


</div>





<div className="rounded-3xl border border-white/10 bg-white/5 p-6">


<h3 className="text-xl font-bold">

Examples

</h3>


<div className="mt-4 space-y-3">


<button

onClick={()=>setPrompt("AI Resume Builder for Students")}

className="w-full rounded-xl bg-slate-800 p-3 text-left"

>

AI Resume Builder

</button>



<button

onClick={()=>setPrompt("AI Hospital Management System")}

className="w-full rounded-xl bg-slate-800 p-3 text-left"

>

AI Hospital Management

</button>



<button

onClick={()=>setPrompt("AI Farming Assistant")}

className="w-full rounded-xl bg-slate-800 p-3 text-left"

>

AI Farming Assistant

</button>


</div>


</div>



</div>



</div>



</div>


</main>


  );

}