const {MongoClient} = require('mongodb')

const url = "mongodb://localhost:27017/"

const client = new MongoClient(url)

const connectDB = async()=>{
    await client.connect()
    console.log("Mongodb Connected");
    const db = client.db('Sudheer')
    const Students = await db.createCollection("students")
    console.log("Database Created");
    
    await Students.insertMany([
        {
          name:"sudheer",
          age:21,
          course:"mern"  
        },
        {
            name:"Akash",
            age:23,
            course:"php"
        },
        {
            name:"Ashish",
            age:23,
            course:"java"
        }
    ])
    
}

connectDB()


