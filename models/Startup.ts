import mongoose, { Schema } from "mongoose";


const StartupSchema = new Schema(

  {

    prompt:{
      type:String,
      required:true,
    },


    result:{
      type:String,
      required:true,
    },


    favorite:{
      type:Boolean,
      default:false,
    },


    userId:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"User",
      required:true,
    }

  },

  {
    timestamps:true,
  }

);



export default mongoose.models.Startup ||
mongoose.model(
  "Startup",
  StartupSchema
);