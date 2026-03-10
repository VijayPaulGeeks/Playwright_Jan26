import axios from "axios"
import * as dotenv from "dotenv"
dotenv.config({path:"data/jiratoke.env"})


const endpoint = "https://manual-testing-demoproject.atlassian.net/rest/api/2/issue"


async function createIssue(summary: string, description: string) {



    const response = await axios.post(endpoint,
        {



            "fields": {
                "project": {
                    "key": "JAN"
                },
                "summary": summary,
                "description": description,
                "issuetype": {
                    "name": "Bug"
                }
            }
        }, {
        headers: {
            "Content-Type": "application/json"
        },
        auth: {
           // Access the variables using process.env
                "username": process.env.JR_Username as string,
                "password": process.env.JR_Password as string 
        }
    })


    console.log(response);


}


createIssue("Bug created through PW API", "Creating bug using JIRA REST API Reported By: Vijay Hirudayaraj")