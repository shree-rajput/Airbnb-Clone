const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const mongourl = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
  try {
    await mongoose.connect(mongourl);
    console.log("Connection successful!!!");
  } catch (err) {
    console.log("Connection failed:", err);
    process.exit(1);
  }
}

main();

const initDB = async () => {
  try {
    await Listing.deleteMany({});
    await Listing.insertMany(initData.data);
    console.log("Data was initialized");
  } catch (err) {
    console.error("Error seeding DB:", err);
  } finally {
    mongoose.connection.close(); // ✅ Close connection after seeding
  }
};

initDB();
