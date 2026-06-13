import clientPromise from "@/lib/mongodb"

export async function POST(request) {

    const body = await request.json()
    const client = await clientPromise
    const db = client.db("bittree")
    const collection = db.collection("links")

    const doc = await collection.findOne({ handle: body.handle })

    if (doc) {
        return Response.json({ succes: false, error: true, message: 'This bittr.ee already exists' })
    }
    const result = await collection.insertOne(body)


    return Response.json({ succes: true, error: false, result: result, message: 'Added' })
}

