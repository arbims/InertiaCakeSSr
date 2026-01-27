import { createInertiaApp } from '@inertiajs/react'
import { renderToString } from 'react-dom/server'
import React from 'react'

export default async (page) => {
  try {
    const result = await createInertiaApp({
      page,
      render: renderToString,
      resolve: name => {
        const pages = import.meta.glob('./Pages/**/*.jsx', { eager: true })
        const pagePath = `./Pages/${name}.jsx`
        const availablePaths = Object.keys(pages)
        
        // Log pour débogage
        console.log('🔍 Résolution SSR:', {
          name,
          pagePath,
          availablePages: availablePaths
        })
        
        // Essayer d'abord le chemin exact
        let pageModule = pages[pagePath]
        
        // Si pas trouvé, essayer de trouver avec différentes variations
        if (!pageModule) {
          // Essayer avec le nom de fichier seulement
          const fileName = name.split('/').pop()
          const matchingPath = availablePaths.find(path => 
            path.endsWith(`/${fileName}.jsx`) ||
            path === `./Pages/${name}.jsx` ||
            path.includes(`/${name}.jsx`)
          )
          
          if (matchingPath) {
            console.log(`✅ Page trouvée avec chemin alternatif: ${matchingPath} (recherché: ${pagePath})`)
            pageModule = pages[matchingPath]
          }
        }
        
        if (!pageModule) {
          console.error('❌ Page non trouvée:', {
            recherché: pagePath,
            nom: name,
            pagesDisponibles: availablePaths
          })
          throw new Error(`Page non trouvée: ${pagePath}. Pages disponibles: ${availablePaths.join(', ')}`)
        }
        
        // Extraire le composant par défaut du module
        const component = pageModule.default || pageModule
        if (!component) {
          throw new Error(`Le module ${pagePath} n'exporte pas de composant par défaut`)
        }
        
        return component
      },
      setup({ App, props }) {
        // App est le composant de la page avec les props Inertia
        // Utiliser JSX comme dans main.jsx
        return <App {...props} />
      },
    })
    
    // createInertiaApp avec renderToString retourne un objet { head: string[], body: string }
    console.log('SSR Result:', {
      hasHead: !!result.head,
      headLength: result.head?.length || 0,
      hasBody: !!result.body,
      bodyLength: result.body?.length || 0,
      bodyPreview: result.body?.substring(0, 100) || 'vide'
    })
    
    return result
  } catch (error) {
    console.error('Erreur SSR:', error)
    throw error
  }
}
