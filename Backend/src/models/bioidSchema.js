import mongoose, { Schema } from "mongoose";

const bioidSchema = new Schema({
  code: {
    type: String,
    required: true,
    unique: true, 
  },
  used: {
    type: Boolean,
    default: false,
  },
});


const BioId = mongoose.model('BioId', bioidSchema);
export default BioId

