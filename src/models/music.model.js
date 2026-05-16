import mongoose,{Schema} from "mongoose";

const musicSchema = new Schema({

    title:{
        type:String,
        required:true,
        trim:true
    },

    uri:{
        type:String,
        required:true
    },

    artist:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    album:[{
        type:Schema.Types.ObjectId,
        ref:"Album",
        default:null
    }],

    genre:{
        type:String,
        required:true
    },

    releaseDate:{
        type:Date,
        default:Date.now
    }

},{
    timestamps:true
});

const Music = mongoose.model("Music",musicSchema);

export default Music;