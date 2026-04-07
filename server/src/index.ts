import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import { z } from 'zod'
import { siteContent } from './data/siteContent.js'

dotenv.config()

const app = express()
const port = Number(process.env.PORT ?? 4000)
const clientOrigin = process.env.CLIENT_ORIGIN ?? 'http://localhost:5173'

const bookingSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(6),
  email: z.email(),
  preferredService: z.string().min(2),
  preferredDate: z.string().min(8),
  message: z.string().optional(),
})

app.use(
  cors({
    origin: clientOrigin,
  }),
)
app.use(express.json())

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' })
})

app.get('/api/site-content', (_request, response) => {
  response.json(siteContent)
})

app.post('/api/bookings', (request, response) => {
  const parsed = bookingSchema.safeParse(request.body)

  if (!parsed.success) {
    return response.status(400).json({
      message: 'Please complete the required booking fields.',
      issues: parsed.error.flatten(),
    })
  }

  const enquiryId = `ENQ-${Date.now()}`

  return response.status(201).json({
    message: 'Booking enquiry received successfully.',
    enquiryId,
  })
})

app.listen(port, () => {
  console.log(`Massage shop API listening on http://localhost:${port}`)
})
