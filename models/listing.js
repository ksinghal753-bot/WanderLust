const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    
    description: String,

    image: {
        type: String,
        default: "https://unsplash.com/photos/wooden-chapel-in-forest-below-cliff--XlXpAZI_KY",
        set: (v) => 
            v === ""
                ? "https://unsplash.com/photos/wooden-chapel-in-forest-below-cliff--XlXpAZI_KY" 
                : v,
    },

    price: Number,
    location: String,
    country: String,
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;