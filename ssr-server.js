import { createServer } from 'http'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const port = process.env.SSR_PORT || 13715

let render
try {
  const bundlePath = resolve(__dirname, './webroot/assets/ssr/ssr.js')
  console.log('📦 Chargement du bundle SSR:', bundlePath)
  const bundle = await import(bundlePath)
  render = bundle.default
  if (!render || typeof render !== 'function') {
    throw new Error('La fonction render n\'est pas exportée par défaut dans le bundle SSR')
  }
  console.log('✅ Bundle SSR chargé avec succès')
} catch (error) {
  console.error('❌ Erreur: Bundle SSR non trouvé ou invalide')
  console.error('Détails:', error.message)
  console.error('Stack:', error.stack)
  console.error('Exécutez: npm run build:ssr')
  process.exit(1)
}

createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/render') {
    let body = ''
    req.on('data', chunk => { body += chunk })
    req.on('end', async () => {
      try {
        const page = JSON.parse(body)
        console.log('📥 Rendering:', page.component)
        
        const rendered = await render(page)
        
        console.log('📦 Type:', typeof rendered)
        console.log('📦 Is null:', rendered === null)
        console.log('📦 Keys:', rendered && typeof rendered === 'object' ? Object.keys(rendered) : 'N/A')
        console.log('📦 Full rendered:', JSON.stringify(rendered, null, 2).substring(0, 500))
        
        // createInertiaApp avec React retourne un objet { head: string[], body: string }
        let head = []
        let html = ''
        
        if (typeof rendered === 'object' && rendered !== null) {
          // Inertia.js React SSR retourne { head, body }
          if (Array.isArray(rendered.head)) {
            head = rendered.head
          } else if (rendered.head) {
            head = [rendered.head]
          }
          
          html = rendered.body || ''
          
          console.log('📋 Head type:', typeof rendered.head, Array.isArray(rendered.head))
          console.log('📋 Body type:', typeof rendered.body)
          console.log('📋 Body value:', html ? html.substring(0, 200) : 'VIDE')
        } else if (typeof rendered === 'string') {
          // Fallback si c'est directement une string
          html = rendered
          console.log('⚠️ Rendered est une string directe')
        } else {
          html = String(rendered)
          console.log('⚠️ Rendered converti en string')
        }
        
        console.log('✅ Head items:', head.length)
        console.log('✅ HTML length:', html.length)
        console.log('✅ HTML preview:', html.substring(0, 150))
        
        if (!html || html.trim() === '') {
          console.error('❌ HTML vide ou null!')
          console.error('Rendered complet:', rendered)
          throw new Error('HTML vide généré - le composant React n\'a pas été rendu')
        }
        
        const pageData = JSON.stringify(page).replace(/&/g, '&amp;').replace(/"/g, '&quot;')
        
        // Retourner seulement le HTML du composant, sans envelopper dans un div
        // Le PHP (InertiaHelper) ajoutera le div avec id="app" et data-page
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({
          head: head,
          body: html  // Juste le HTML du composant React, sans enveloppement
        }))
      } catch (error) {
        console.error('❌ SSR Error:', error.message)
        console.error(error.stack)
        res.writeHead(500, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ error: error.message }))
      }
    })
  } else {
    res.writeHead(404)
    res.end()
  }
}).listen(port, () => {
  console.log(`🚀 SSR server: http://127.0.0.1:${port}`)
})
