import Link from "next/link"
import clientPromise from "@/lib/mongodb"
import { notFound } from "next/navigation"

export default async function Page({ params }) {
    const handle = (await params).handle

    const client = await clientPromise
    const db = client.db("bittree")
    const collection = db.collection("links")
    const item = await collection.findOne({ handle: handle })
    if(!item){
        return notFound()
    }



    const item2 = {
        "_id": {
            "$oid": "6a2ccb47de6659f536efb65b"
        },
        "links": [
            {
                "link": "facebook",
                "linktext": "www.facebook.com/abiral"
            },
            {
                "link": "instagram",
                "linktext": "www.instagram.com/abiral"
            }
        ],
        "handle": "Abiral",
        "pic": "https://avatars.githubusercontent.com/u/211180330?v=4"
    }

    return <div className="flex min-h-screen bg-pink-400 justify-center items-start py-10">
        {item && <div className="photo flex justify-center items-center flex-col gap-4">
            <img className="rounded-full h-30" src={item.pic} alt="" />
            <span className="font-bold text-2xl">@{item.handle}</span>
            <span className="desc w-80 text-center">{item.desc}</span>
            <div className="links">
                {
                    item.links.map((item, index) => {
                        return <Link key={index} href={item.link}><div className="flex justify-center py-4 px-2 w-[30vw] bg-purple-100 rounded-lg my-3">

                            {item.linktext}
                        </div>
                        </Link>
                    })
                }
            </div>
        </div>}
    </div>
}