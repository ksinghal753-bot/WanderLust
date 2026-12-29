const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/init/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema, reviewSchema } = require("./schema.js");
const Review = require("./models/review.js");

const listings = require("./routes/listing.js");
const reviews = require("./routes/review.js");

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

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

app.get("/", (req, res) => {
    res.send("Hi, I am root");
});
 
app.use("/listings", listings);
app.use("/listings/:id/reviews", reviews);

//Sample url
/*
app.get("/testListing", async (req, res) => {
    let sampleListing = new Listing({
        title: "My New House",
        description: "A cozy wooden chapel nestled in a lush green forest.",
        price: 2000,
        location: "California, USA",
        country: "USA", 
    });

    await sampleListing.save();
    console.log("Sample was saved");
    res.send("Successful testing");
});
*/

//Page not found response
app.all('*', (req, res, next) => {
    next(new ExpressError(404, "Page Not Found!"));
});

//Middleware defining
app.use((err, req, res, next) => {
    let { statusCode=500, message="Something went wrong!" } = err;
    res.status(statusCode).render("error.ejs", { message });

    //res.status(statusCode).send(message);
    //res.send("Something went wrong.");
});

app.listen(8080, () => {
    console.log("Server is listening to port 8080");
});