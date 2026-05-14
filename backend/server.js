const { Client } = require('pg');
const express = require('express');
const moment = require('moment-timezone');
const cors = require('cors');


const timezone = 'Asia/Kolkata';
const connection = new Client({
  connectionString: 'postgres://root:J0UqbqGH5JGGBUcwIVnNwSat3civEEPa@dpg-cgqgnmm4dad5es0nv26g-a.oregon-postgres.render.com/dbnotes',
  ssl: {
    rejectUnauthorized: false,
  },
});
connection.connect();

const app = express();
app.use(express.json());
app.use(cors({
  origin: ['https://notes-frontend-no7z.onrender.com', 'http://localhost:3000',"https://notes.amanshakya.tech"]
}));

// To Preview All Notes on Home page
app.get('/',(request,responce)=>{
  connection.query('SELECT * FROM Notes ORDER BY datetime DESC;',(error, results) => {
    responce.status(200).json({data:results})
  });
})

// To Create a New Note
app.post('/createNote',(request,responce)=>{
  let title = request.body.title;
  let data = request.body.data;
  let datetime = moment.tz(timezone).format('YYYY-MM-DD HH:mm:ss');
  let username = request.body.username;

  connection.query(`Insert into Notes values('${title}','${data}','${datetime}','${username}');`,(error, results) => {
    console.log(error)
    if (error && error.code == "ER_DUP_ENTRY"){
      console.log("Duplicate Entry Entered");
        connection.query('SELECT * FROM Notes ORDER BY datetime DESC;',(error, results) => {
          responce.status(200).json({"message":'Duplicate entry for primary key',"data":results})
        });
    }
    else{
        connection.query('SELECT * FROM Notes ORDER BY datetime DESC;',(error, results) => {
          responce.status(200).json({"message":'Notes Saved Succefully',"data":results})
        });
    }
  });
})

// Delete a notes
app.post('/deleteNote',(request,responce)=>{
  let title = request.body.title;
  connection.query(`Delete From Notes where title = '${title}'`,(error, results) => {
    connection.query('SELECT * FROM Notes ORDER BY datetime DESC;',(error, results) => {
      responce.status(200).json({"message":'Notes Delete Succefully',"data":results})
    });
  });
})



// Running app on 3000 Port
app.listen(3000,()=>{
  console.log("Server is running on port 3000")
})
