const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/init/listing.js");
const User = require("../models/user.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
    .then(() => {
        console.log("connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(MONGO_URL);
}


const initDB = async () => {
    await Listing.deleteMany({});

    //Owner Property
    initData.data = initData.data.map((obj) => ({
        ...obj, 
        owner: "6b353cce02fd7c56dc6c120e",
    }));

    await Listing.insertMany(initData.data);
    console.log("Data was initialized");
};


initDB();