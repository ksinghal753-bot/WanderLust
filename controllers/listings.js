const Listing = require("../models/init/listing.js");

//require mapbox sdk
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });


//Index
/*
module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
};
*/
//Index
module.exports.index = async (req, res) => {
  const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
  let filter = {};

  if (q) {
    const safe = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(safe, "i");
    filter = { $or: [{ title: regex }, { location: regex }, { country: regex }] };
  }

  const allListings = await Listing.find(filter);
  res.render("listings/index.ejs", { allListings });
};

//New
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

//Show
module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
    .populate({path: "reviews",
        populate: {
            path: "author",
        },
    })
    .populate("owner");
    
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }

    //for mapbox map
    if (listing.geometry?.coordinates?.length !== 2) 
    {
    const response = await geocodingClient
        .forwardGeocode({ query: `${listing.location}, ${listing.country}`, limit: 1 })
        .send();
    const geometry = response.body.features[0]?.geometry;

    if (geometry) {
        await Listing.updateOne({ _id: listing._id }, { geometry });
        listing.geometry = geometry;
     }
    }

    console.log(listing);
    res.render("listings/show.ejs", { listing });
};

//Create
module.exports.createListing = async (req, res, next) => {
    let response = await geocodingClient
        .forwardGeocode ({
            query: req.body.listing.location,
            limit: 1
        })
        .send();

    //console.log(response.body.features[0].geometry);
    //res.send("done");

    let url = req.file.path;
    let filename = req.file.filename;
        //console.log(url, "..", filename);
    //try {
        //let { title, description, image, price, location, country } = req.body;
        //let listing = req.body.listing;
        
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = { url, filename };

    newListing.geometry = response.body.features[0].geometry;

    let savedListing = await newListing.save();
    console.log(savedListing);

    //creating flash
    req.flash("success", "New Listing Created!");

     //console.log(listing);
    res.redirect("/listings");
    //} catch(err) {
        //next(err);
    //}
};

//Edit
module.exports.editListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing does not exist!");
        return res.redirect("/listings");
    }

    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/h_300,w_250");
    
    res.render("listings/edit.ejs", { listing, originalImageUrl });
};

//Update
module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing =await Listing.findByIdAndUpdate(id, {...req.body.listing});

    if(typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename };
        await listing.save();
    }

    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

//Delete
module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
};