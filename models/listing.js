// const mongoose = require("mongoose");
// const Schema = mongoose.Schema;

// const listingSchema = new Schema ({
//     title : {
//         type :String ,
//         required : true ,
//     }, 
//      description : String ,
//       image : {
//         filename:String ,
//         default : "https://unsplash.com/photos/a-couple-white-flowers-9IKCgeae-X4",
//         set : (v) => v === "" ? "https://unsplash.com/photos/a-couple-white-flowers-9IKCgeae-X4" : v, 
//       },
//        price : Number ,
//         location : String ,
//          country : String ,
// });

// const Listing = mongoose.model("Listing" , listingSchema);
// module.exports = Listing;


const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    filename: String,
    url: String,
  },
  price: Number,
  location: String,
  country: String,
});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
