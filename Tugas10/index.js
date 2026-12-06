
const { Hono } = require('hono')
const { serve } = require('@hono/node-server')

const app = new Hono()

const { z } = require('zod')
const { zValidator } = require('@hono/zod-validator')

const registerSchema = z.object({
  nama: z.string().min(3, 'Nama minimal 3 karakter'),
  email: z.string().email('Format email tidak valid'),
  password: z.string().min(8, 'Password minimal 8 karakter'),
  umur: z.number().min(17, 'Umur minimal 17 tahun')
})


app.post(
  '/api/auth/register',
  zValidator('json', registerSchema, (result, c) => {
    if (!result.success) {
      return c.json({
        success: false,
        message: 'Validasi gagal',
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message
        }))
      }, 400)
    }
  }),
  (c) => {
    const data = c.req.valid('json')

    return c.json({
      success: true,
      message: 'Pendaftaran berhasil',
      data
    }, 201)
  }
)


app.get('/', (c) => {
  return c.text('Server Hono Tugas10 Berhasil!')
})

serve({
  fetch: app.fetch,
  port: 3000
})

console.log('Server berjalan di http://localhost:3000')
