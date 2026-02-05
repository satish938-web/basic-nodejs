import mongodb from 'mongodb';
async function ConnectDb() {let client= await mongodb.MongoClient.connect("mongodb://127.0.0.1:27017");
    let database = client.db("Node.js");
    let collection = await database.createCollection("nodecollection");
    console.log("Collection created");
     let result = await collection.insertOne({name:"satish",age:"23"});
     console.log("data inserted");
     console.log(result);
}

ConnectDb()