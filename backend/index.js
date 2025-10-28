//imports
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import admin from 'firebase-admin'
import fs from "fs";
// import serviceAccount from process.env.GOOGLE_APPLICATION_CREDENTIALS with {type:'json'};
import bodyParser from 'body-parser'
import 'dotenv/config'

//configs
const serviceAccountPath=process.env.GOOGLE_APPLICATION_CREDENTIALS
const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
const app = express();
app.use(express.json());
app.use(cors());
app.use(bodyParser.urlencoded({extended:true}));
const corsOptions = {
  origin: 'http://localhost:5173', // Replace with your allowed origin(s)
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allowed HTTP methods
  allowedHeaders: ['Content-Type', 'Authorization'], // Allowed headers
  credentials: true // Allow sending cookies/authorization headers
};
app.use(cors(corsOptions));


dotenv.config();



admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});



//code
const db = admin.firestore(); 



let docRef=db.collection('doctors') 


//get doctors

app.get('/getappointments',async(req,res)=>{
  console.log('recieved a request')
  

  try{
    const snapshot=await db.collection("doctors").get();
    const doctors=snapshot.docs.map(doc=>({...doc.data()}))
    res.json(doctors)
  }catch (error){
console.error("Failed", error)
  }

})


//add doctor 
// const addDoctor=async ()=>{
//   try{
//    await docRef.add({
//     name:'Piyush Jain',
//     fee:'500',
//     experience:'4',
//     photoUrl:'https://helloworld/sds/',
//     specialization:'Cardiologist',
//    })
//   }catch(error){
    
//   }
// }





// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
