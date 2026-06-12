import { Hono } from 'hono'
import fs from 'fs/promises'

const app = new Hono()

app.get('/', c => 
    c.json({
        name: 'Random API',
        version: '1.0'
    })
)

app.get('/fact', async (c) => {
    try {
        const res = await fetch('https://uselessfacts.jsph.pl/api/v2/facts/random?language=en')
        if(!res.ok) return c.json({error: 'err'}, 500)
        
        const data = await res.json()
        return c.json({
            fact: data.text,
            source: data.source
        })
    } catch(error){
        return c.json({error: 'err'}, 500)
    }
})

app.get('/joke', async (c) => {
    try {
        const res = await fetch('https://geek-jokes.sameerkumar.website/api?format=json')
        if(!res.ok) return c.json({error: 'err'}, 500)
        const data = await res.json()
        return c.json(data)
    } catch(error){
        return c.json({error: 'err'}, 500)
    }
})

app.post('/echo', async (c) => {
    const body = await c.req.json()
    const message = body.message
    if(!message) return c.json({error: 'empty message'}, 400)
    
    return c.json({
        received: message
    })
})

app.get('/docs', (c) => {
    return c.html(`
        <html>
            <body>
                <script id="api-reference" data-url='/openapi.yml'></script>
                <script src="https://cdn.jsdelivr.net/npm/@scalar/api-reference"></script>
            </body>
        </html>
    `)
})

app.get('/openapi.yml', async (c) => {
    try {
        const data = await fs.readFile(new URL('./openapi.yml', import.meta.url), 'utf8')
        c.header('Content-Type', 'text/yaml')
        return c.body(data)
    } catch (err) {
        return c.json({ error: 'not found' }, 404)
    }
})


Bun.serve({
  port: 3543,
  fetch: app.fetch,
})

console.log('Listening on http://localhost:3543')