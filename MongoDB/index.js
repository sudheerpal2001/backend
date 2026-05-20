const {MongoClient} = require('mongodb')

const url = "mongodb://localhost:27017/"

const client = new MongoClient(url)

async function connectDB(){
    await client.connect()
    console.log("Mongodb Connected");
    const db = client.db('school')
    const Students = await db.createCollection("students")
    console.log("Database Created");
    
    await Students.insertMany([
        {
          name:"sudheer",
          age:21  
        },
        {
            name:"Akash",
            age:23
        }
    ])
    
}

connectDB()

