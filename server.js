require('dotenv').config();
const app = require('./src/app');
const connectToDB = require('./src/config/database')
// const { resume, selfDescription, jobDescription } = require('./src/services/temp'); 
// const generateInterviewReport = require('./src/services/ai.service')

const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);


connectToDB();
// generateInterviewReport({resume, selfDescription, jobDescription}); 

app.listen(3000, ()=>{
    console.log("Server is successfully running on port 3000")
})