import express from "express"
import sqlite3 from "sqlite3"
import { GoogleGenAI } from "@google/genai";
import 'dotenv/config';
import cors from 'cors'

var app = express()
app.use(express.json())
app.use(express.static('public'))
app.use(cors())

app.listen(process.env.HTTP_PORT,() => {
    console.log('Listening on',process.env.HTTP_PORT)
})

const db = new sqlite3.Database('resume.db', (err) => {
    if(err){
        console.error("Error opening database:",err.message)
    } else {
        console.log("Connected to database")
    }
})

app.post("/job",(req,res) => {
    let strJobTitle = req.body.title
    let strResponsibilites = req.body.responsibilities
    let strDate = req.body.date

    const strQuery = "INSERT INTO tblJobs VALUES (?,?,?)"
    db.run(strQuery,[strJobTitle, strResponsibilites, strDate],function(err){
        if(err){
            res.status(401).json({outcome:"error",message:err.message})
        } else {
            res.status(201).json({outcome:"success",message:`Inserted job`})
        }
    })
})

app.post("/education",(req,res) => {
    let strSchool = req.body.school
    let strDegree = req.body.degree
    let numGPA = req.body.gpa
    let strDate = req.body.date

    const strQuery = "INSERT INTO tblEducation VALUES (?,?,?,?)"
    db.run(strQuery,[strSchool, strDegree, numGPA, strDate],function(err){
        if(err){
            res.status(401).json({outcome:"error",message:err.message})
        } else {
            res.status(201).json({outcome:"success",message:`Inserted school`})
        }
    })
})

app.post("/skill",(req,res) => {
    let strSkillName = req.body.name

    const strQuery = "INSERT INTO tblSkills VALUES (?)"
    db.run(strQuery,[strSkillName],function(err){
        if(err){
            res.status(401).json({outcome:"error",message:err.message})
        } else {
            res.status(201).json({outcome:"success",message:`Inserted skill`})
        }
    })
})

app.post("/award",(req,res) => {
    let strAwardTitle = req.body.name
    let strDate = req.body.date

    const strQuery = "INSERT INTO tblAwards VALUES (?,?)"
    db.run(strQuery,[strAwardTitle, strDate],function(err){
        if(err){
            res.status(401).json({outcome:"error",message:err.message})
        } else {
            res.status(201).json({outcome:"success",message:`Inserted award`})
        }
    })
})














/*
// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Explain how AI works in a few words",
  });
  console.log(response.text);
}

main();
*/
