"use client";

import { useEffect, useState } from "react";
import jsPDF from "jspdf";

interface Startup {
  _id: string;
  prompt: string;
  result: string;
  createdAt: string;
  favorite: boolean;
}

export default function HistoryPage() {

  const [startups, setStartups] = useState<Startup[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const [selectedStartup, setSelectedStartup] =
    useState<Startup | null>(null);


  useEffect(() => {
    loadStartups();
  }, []);


  async function loadStartups() {

    try {

      const res = await fetch("/api/startups");

      const data = await res.json();

      setStartups(data);

    } catch(error){

      console.error(error);

    } finally {

      setLoading(false);

    }

  }



  async function deleteStartup(id:string){

    const confirmDelete =
      window.confirm(
        "Delete this startup?"
      );


    if(!confirmDelete) return;


    try{

      await fetch("/api/startups",{
        method:"DELETE",
        headers:{
          "Content-Type":"application/json",
        },
        body:JSON.stringify({
          id,
        }),
      });


      setStartups((prev)=>
        prev.filter(
          (item)=>item._id!==id
        )
      );


    }catch(error){

      console.error(error);

    }

  }




  async function toggleFavorite(startup:Startup){

    try{

      const res = await fetch(
        "/api/startups",
        {
          method:"PATCH",
          headers:{
            "Content-Type":"application/json",
          },
          body:JSON.stringify({
            id:startup._id,
            favorite:!startup.favorite,
          }),
        }
      );


      const updated =
        await res.json();


      setStartups((prev)=>
        prev.map((item)=>
          item._id===updated._id
          ? updated
          : item
        )
      );


    }catch(error){

      console.error(error);

    }

  }





  function downloadPDF(startup:Startup){

    const pdf = new jsPDF();


    pdf.setFontSize(18);

    pdf.text(
      "AI Startup Plan",
      20,
      20
    );


    pdf.setFontSize(12);


    pdf.text(
      `Startup: ${startup.prompt}`,
      20,
      40
    );


    const lines =
      pdf.splitTextToSize(
        startup.result,
        170
      );


    pdf.text(
      lines,
      20,
      60
    );


    pdf.save(
      `${startup.prompt}.pdf`
    );

  }





  const filteredStartups =
    startups.filter((startup)=>{

      const searchMatch =
        startup.prompt
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
        ||
        startup.result
        .toLowerCase()
        .includes(
          search.toLowerCase()
        );


      const favMatch =
        favoritesOnly
        ? startup.favorite
        : true;


      return searchMatch && favMatch;

    });




  return (

    <main className="min-h-screen bg-slate-950 text-white p-10">


      <h1 className="text-5xl font-bold mb-8">
        📜 Startup History
      </h1>


      <div className="flex gap-4 mb-8">


        <input

          value={search}

          onChange={(e)=>
            setSearch(e.target.value)
          }

          placeholder="🔍 Search startup..."

          className="flex-1 rounded-xl bg-slate-900 border border-slate-700 px-5 py-4"

        />


        <button

          onClick={()=>
            setFavoritesOnly(!favoritesOnly)
          }

          className="rounded-xl bg-yellow-600 px-6"

        >

          ⭐ Favorites

        </button>


      </div>



      {loading ? (

        <p>
          Loading...
        </p>

      ) : (

        <div className="space-y-8">


          {filteredStartups.map((startup)=>(


            <div

              key={startup._id}

              className="rounded-2xl bg-slate-900 border border-slate-700 p-8"

            >


              <h2 className="text-3xl font-bold text-cyan-400">

                🚀 {startup.prompt}

              </h2>


              <p className="text-gray-400 mt-2">

                {new Date(
                  startup.createdAt
                ).toLocaleString()}

              </p>


              <div className="mt-5 bg-slate-800 p-5 rounded-xl">

                <p className="line-clamp-5 whitespace-pre-wrap">

                  {startup.result}

                </p>

              </div>



              <div className="flex gap-3 mt-6 flex-wrap">


                <button

                  onClick={()=>
                    setSelectedStartup(startup)
                  }

                  className="bg-blue-600 px-5 py-2 rounded-lg"

                >

                  👁 View

                </button>


                <button

                  onClick={()=>
                    toggleFavorite(startup)
                  }

                  className="bg-yellow-600 px-5 py-2 rounded-lg"

                >

                  {startup.favorite
                    ? "⭐ Saved"
                    : "☆ Favorite"}

                </button>


                <button

                  onClick={()=>
                    deleteStartup(startup._id)
                  }

                  className="bg-red-600 px-5 py-2 rounded-lg"

                >

                  🗑 Delete

                </button>


              </div>


            </div>


          ))}


        </div>

      )}      {/* View Details Modal */}

      {selectedStartup && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6">

          <div className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-slate-900 p-8">


            <div className="mb-6 flex items-center justify-between">

              <h2 className="text-3xl font-bold text-cyan-400">
                🚀 {selectedStartup.prompt}
              </h2>


              <button
                onClick={() =>
                  setSelectedStartup(null)
                }
                className="rounded-lg bg-red-600 px-4 py-2 hover:bg-red-700"
              >
                ✖ Close
              </button>

            </div>



            <p className="mb-6 text-sm text-gray-400">

              Generated on{" "}
              {new Date(
                selectedStartup.createdAt
              ).toLocaleString()}

            </p>



            <div className="rounded-xl bg-slate-800 p-6">

              <pre className="whitespace-pre-wrap font-sans leading-8 text-gray-200">
                {selectedStartup.result}
              </pre>

            </div>



            <div className="mt-8 flex flex-wrap gap-4">


              <button

                onClick={() =>
                  navigator.clipboard.writeText(
                    selectedStartup.result
                  )
                }

                className="rounded-lg bg-green-600 px-5 py-2 hover:bg-green-700"

              >

                📋 Copy

              </button>



              <button

                onClick={() =>
                  downloadPDF(selectedStartup)
                }

                className="rounded-lg bg-purple-600 px-5 py-2 hover:bg-purple-700"

              >

                📄 Download PDF

              </button>



              <button

                onClick={() =>
                  window.print()
                }

                className="rounded-lg bg-orange-600 px-5 py-2 hover:bg-orange-700"

              >

                🖨 Print

              </button>



              <button

                onClick={() =>
                  setSelectedStartup(null)
                }

                className="rounded-lg bg-slate-700 px-5 py-2 hover:bg-slate-600"

              >

                Close

              </button>


            </div>


          </div>

        </div>

      )}


    </main>

  );

}