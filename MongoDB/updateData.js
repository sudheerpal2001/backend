const {MongoClient} = require('mongodb')

const url = "mongodb://localhost:27017/"

const client = new MongoClient(url)

const updateData = async()=>{
    await client.connect()
    console.log("Mongodb Is Connected");

    const Database = client.db('Sudheer')

    // select collection
    const collection = await Database.collection("students")

    // update data

    // await collection.updateOne(
    //     {name:"sudheer"},
    //     {$set:{
    //         name:"Sudheer Pal",
    //         age:23
    //     }}
    // )

    // update many

    await collection.updateMany(
        {age:{$gte:23}},
        {$set:{
            class:12
        }}
    )
    console.log("Data Updated");
    
    
}

updateData();