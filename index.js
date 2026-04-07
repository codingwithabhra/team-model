const express = require("express");
const app = express();
app.use(express.json());

const cors = require("cors");
const corsOption = {
    origin: "*",
    credentials: true,
    optionSuccessStatus: 200,
};

app.use(cors(corsOption));

const { initialisedatabase } = require("./db/db.connect");
const TeamDatas = require("./model/team.models");
initialisedatabase();

// to create new data
async function createNewTeam(newData){
    try {
        const newTeam = new TeamDatas(newData);
        const saveTeam = await newTeam.save();
        return saveTeam; 
    } catch (error) {
        throw error;
    };
};

app.get("/", (req, res) => {
    res.send("Welcome to TEAM MODEL");
});

app.post("/teams", async(req, res) => {
    try {
        const createnewTeam = await createNewTeam(req.body);
        res.status(201).json({message: "Team created successfully", data: createnewTeam});
    } catch (error) {
        console.log("The error is - ", error);
        res.status(500).json({error: "Failed to create team"});
    };
});

// to get all the data
async function getAllTeam(){
    try {
        const allTeams = await TeamDatas.find();
        return allTeams;
    } catch (error) {
        throw error;
    };
};

app.get("/teams", async (req, res) => {
    try {
        const allTeams = await getAllTeam();
        if(allTeams.length !== 0){
            res.json(allTeams);
        } else {
            res.status(404).json({message: "No team found"});
        };
    } catch (error) {
        console.log("The error is - ", error);
        res.status(500).json({ error: "Failed to fetch teams from database" });
    }
});

const PORT = 3000;
app.listen(PORT, () =>{
    console.log(`Server is running on PORT ${PORT}`);
});