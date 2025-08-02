import mongoose from 'mongoose'

const PoemSchema = new mongoose.Schema({
  highlights: { type: [String], required: true }, 
}, { timestamps: true })

export default mongoose.models.Poem || mongoose.model('Poem', PoemSchema)
