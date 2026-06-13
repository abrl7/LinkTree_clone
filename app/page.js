"use client"
import React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {

  const router= useRouter()
  const [text, settext] = useState("")

  const createTree=()=>{
router.push(`/generate?handle=${text}`)
  }
  return (
    <main>
      <section className="bg-[#d2e823] min-h-screen grid grid-cols-2">
        <div className=" flex flex-col  justify-center ml-[5vw] gap-8 pt-15">
          <h1 className="text-[#254f1a] font-extrabold text-8xl text-center">
            A link in bio built for you.
          </h1>
          <p className="text-[#254f1a] font-sans">Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.</p>
          <div className="input flex gap-5">
            <input value={text} onChange={(e)=>{settext(e.target.value)}} type="text" placeholder="linktr.ee/" className="bg-white p-4 w-1/2 text-[#757575] font-bold rounded-lg  focus:outline-[#d2e823]" />
            <button onClick={()=>{createTree()}} className="bg-[#254f1a] w-1/2 rounded-full font-bold text-white px-5"> Get started for free </button>
          </div>
        </div>
        <div className=" flex flex-col items-center justify-center mr-[5vw]">
          <img src="/kale.png" className="h-[70%] mt-10" alt="" />
        </div>
      </section>

      {/* section-2 */}
      <section className="bg-[#2665d6] min-h-screen  grid grid-cols-2">
        <div className=" flex flex-col items-center justify-center ml-[5vw]">
          <img src="/home2.png" className="h-[70%] mt-10" alt="" />
        </div>

       <div className=" flex flex-col  justify-center mr-[5vw] gap-8 pt-15">
          <h1 className="text-[#d1e822] font-extrabold text-8xl text-left">
           Create and customize your Linktree in minutes
          </h1>
          <p className="text-white font-sans">Connect all your content across social media, websites, stores and more in one link in bio. Customize every detail or let Linktree automatically enhance it to match your brand and drive more</p>
          <div className="input ">
           
            <button  className="bg-[#d1e822] w-1/2 rounded-full font-bold text-black py-5 px-5"> Get started for free </button>
          </div>
        </div>
       
      </section>
    </main>
  );
}
