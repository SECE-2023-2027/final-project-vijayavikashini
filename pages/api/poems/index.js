import { connectDB } from '@/lib/mongodb'
import Poem from '@/models/Poem'

export default async function handler(req, res) {
  await connectDB()

  if (req.method === 'POST') {
    const { highlights } = req.body
    try {
      if (!highlights || highlights.length === 0) {
        return res.status(400).json({ error: 'No highlights provided' })
      }

      const newPoem = await Poem.create({ highlights }) 
      return res.status(201).json(newPoem)
    } catch (error) {
      console.error('Error saving highlights:', error)
      return res.status(500).json({ error: 'Failed to save highlights' })
    }
  }

  if (req.method === 'GET') {
    try {
      const poems = await Poem.find().sort({ createdAt: -1 })
      return res.status(200).json(poems || [])
    } catch (error) {
      console.error('Error fetching highlights:', error)
      return res.status(500).json({ error: 'Failed to fetch highlights' })
    }
  }

  return res.status(405).json({ error: 'Method not allowed' })
}
