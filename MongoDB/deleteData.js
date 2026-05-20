const {MongoClient} = require('mongodb')

const url = "mongodb://localhost:27017/"

const client = new MongoClient(url)

const deleteData = async()=>{
    await client.connect()
    console.log("Mongodb Is Connected");

    const Database = client.db('Sudheer')

    // select collection
    const collection = await Database.collection("students")

    // delete on edocument

    await collection.deleteOne(
        {name:"Ashish"}
    )

    // delete many
    // await collection.deleteMany(
    //     {age:{$gt:18}}
    // )

    console.log("Data Delete");
    
}
deleteData();