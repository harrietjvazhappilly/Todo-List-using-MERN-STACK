const mongoose = require('mongoose');
const express = require('express');
const { createActivity,getActivities,deleteActivity } = require("./controllers/activityController");

const cors = require('cors');
const dns=require('dns');
dns.setServers(['8.8.8.8','8.8.4.4']);
const app = express();
app.use(express.json());
app.use(cors());

const mongo_url = 
"mongodb+srv://24ct245_db_user:bR0cyZvTc38popQT@cluster0.hzb0bby.mongodb.net/?appName=Cluster0";

mongoose.connect(mongo_url)
.then(() =>  console.log('Connected to MongoDB') )
.catch((err) =>  console.error('Error connecting to MongoDB:', err) );

//http://localhost:8080

app.post('/create', createActivity);
app.get('/', getActivities);
app.delete('/:id', deleteActivity);


app.listen(8080, () => {
  console.log(`Server is listening at port 8080`);
});
