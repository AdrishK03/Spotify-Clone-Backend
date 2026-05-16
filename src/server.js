import "dotenv/config";
import app from "./app.js"
import connectDB from "./db/db.js"

connectDB().then(() =>{
    app.listen(process.env.PORT || 3000,() => {
    console.log(`Server is running on port ${process.env.PORT || 3000}`)
    console.log("http://localhost:" + (process.env.PORT || 3000));
})
})
.catch((error) => {
    console.error("Server Error : ", error);
    process.exit(1); // ensure process exits on fatal DB connection error
});