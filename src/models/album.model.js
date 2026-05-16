import mongoose,{Schema} from "mongoose";

const albumSchema = new Schema(
    {
        title:{
            type:String,
            required:true,
        },
        artist:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        },
        musics:[{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Music",
        }]
    }
)

const Album = mongoose.model("Album",albumSchema)
export default Album;