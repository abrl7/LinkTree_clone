"use client"
import React from 'react'
import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { useSearchParams } from 'next/navigation';

const Generate = () => {
    const searchParams = useSearchParams()
    const [err, setErr] = useState(false)
    const [links, setLinks] = useState([{
        link: "",
        linktext: ""
    }])

    const [handle, sethandle] = useState(searchParams.get("handle"))
    const [pic, setpic] = useState("")
    const [desc, setdesc] = useState("")

    const addLink = () => {
        setLinks(links.concat([{ link: "", linktext: "" }]))
    }

    const handleChange = (index, link, linktext) => {
        setLinks((initialLinks) => {
            return initialLinks.map((item, i) => {
                if (i == index) {
                    return { link, linktext }
                }
                else {
                    return item
                }
            })
        })
    }

    const submitLinks = async () => {


        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "links": links,
            "handle": handle,
            "pic": pic,
            "desc":desc
        });



        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        const r = await fetch("/api/add", requestOptions)
        const result = await r.json()
        if (result.error) {

            setErr(true)
            toast.error(result.message)
        }
        else {
            setLinks([])

            setpic("")
            sethandle("")
            setdesc("")
            setErr(false)
            toast.success(result.message)
        }



    }

    return (
        <div className='min-h-screen bg-green-600 grid grid-cols-2'>
            <ToastContainer />
            <div className="col-1 flex justify-center items-center flex-col">
                <div className='flex flex-col gap-5 justify-center  mt-16'>
                    <h1 className='font-bold text-4xl'>Create Your BitTree</h1>
                    <div className="item flex flex-col gap-3">

                        <h2 className='font-semibold text-2xl'>Step 1: Claim your handle</h2>
                        <div className="mx-4">

                            <input onChange={(e) => { sethandle(e.target.value) }} value={handle||""} className='p-2 focus:outline-green-500 rounded-full bg-white w-full' type="text" placeholder='Choose a handle' />
                            {err && <div className='text-red-600'> Handle already taken!! Choose unique handle </div>}
                        </div>
                    </div>

                    <div className="item flex flex-col gap-3">

                        <h2 className='font-semibold text-2xl'>Step 2: Add your links</h2>
                        {links && links.map((item, index) => {
                            return <div key={index} className="mx-4 flex  gap-3">
                                <input onChange={(e) => { handleChange(index, item.link, e.target.value) }} value={item.linktext || ""} className='p-2 focus:outline-green-500 rounded-full bg-white w-full' type="text" placeholder='Enter link text ' />

                                <input onChange={(e) => { handleChange(index, e.target.value, item.linktext) }} value={item.link || ""} className='p-2 focus:outline-green-500 rounded-full bg-white w-full' type="text" placeholder='Enter link' />


                            </div>
                        })}

                        <button onClick={() => addLink()} className=' p-2 mx-2 bg-black text-white font-bold rounded-xl  '>+ Add link</button>
                    </div>
                    <div className="item flex flex-col gap-3">

                        <h2 className='font-semibold text-2xl'>Step 3: Add Picture and Description</h2>
                        <div className="mx-4 flex flex-col gap-3">
                            <input onChange={(e) => { setpic(e.target.value) }} value={pic || ""} className='p-2 focus:outline-green-500 rounded-full bg-white w-full' type="text" placeholder='Enter link to your picture' />
                            <input onChange={(e) => { setdesc(e.target.value) }} value={desc || ""} className='p-2 focus:outline-green-500 rounded-full bg-white w-full' type="text" placeholder='Enter description' />
                            <button disabled={pic == "" || handle == "" || links[0].linktext == ""} onClick={() => { submitLinks() }} className=' disabled:bg-slate-700 p-2 mx-2 bg-black text-white font-bold rounded-xl  '>Create your BitTree</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="item">

                <div className="col-2 w-full  h-screen">
                    <img className='h-full w-full object-cover' src="/kali.webp" alt="" />
                </div>
            </div>

        </div>
    )
}

export default Generate