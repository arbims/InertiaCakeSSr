<?php
declare(strict_types=1);

namespace Inertia\View\Helper;

use Cake\Core\Configure;
use Cake\View\Helper;
use Inertia\Ssr\HttpGateway;

/**
 * Inertia helper
 */
class InertiaHelper extends Helper
{
    protected $gateway;

    public function initialize(array $config): void
    {
        parent::initialize($config);
        
        if (Configure::read('SSR.enabled', false)) {
            $this->gateway = new HttpGateway();
        }
    }

    /**
     * Returns inertia div with SSR support.
     *
     * @param array $pageData Page data to set into component.
     * @param string $id Id attribute of the div.
     * @param string $class Class attribute of the div.
     * @return string
     */
    public function make(array $pageData, string $id = 'app', string $class = ''): string
    {
        $encodedPageData = json_encode($pageData);

        if ($encodedPageData === false) {
            $encodedPageData = '';
        }

        // Tenter le SSR
        if ($this->gateway) {
            try {
                $ssrResponse = $this->gateway->dispatch($pageData);
                if ($ssrResponse && !empty($ssrResponse->body)) {
                    // Le serveur SSR retourne déjà le HTML du composant
                    // On ajoute juste l'attribut data-page au premier élément
                    $body = $ssrResponse->body;
                    
                    // Si le body commence par un tag, on ajoute data-page au premier élément
                    if (preg_match('/^<(\w+)([^>]*)>/', $body, $matches)) {
                        $tagName = $matches[1];
                        $attributes = $matches[2];
                        
                        // Vérifier si id="app" existe déjà
                        if (strpos($attributes, 'id="' . $id . '"') === false && 
                            strpos($attributes, "id='" . $id . "'") === false) {
                            // Ajouter id="app" si pas présent
                            $attributes = ($attributes ? $attributes . ' ' : '') . 'id="' . $id . '"';
                        }
                        
                        // Ajouter data-page et class
                        $dataPageAttr = 'data-page="' . htmlentities($encodedPageData) . '"';
                        if (strpos($attributes, 'data-page=') === false) {
                            $attributes = ($attributes ? $attributes . ' ' : '') . $dataPageAttr;
                        }
                        
                        if ($class && strpos($attributes, 'class=') === false) {
                            $attributes = ($attributes ? $attributes . ' ' : '') . 'class="' . htmlspecialchars($class) . '"';
                        }
                        
                        return '<' . $tagName . ($attributes ? ' ' . $attributes : '') . '>' . 
                               substr($body, strlen($matches[0])) . 
                               '</' . $tagName . '>';
                    }
                    
                    // Fallback: envelopper dans un div si le format n'est pas reconnu
                    return sprintf(
                        '<div id="%s" data-page="%s" class="%s">%s</div>',
                        $id,
                        htmlentities($encodedPageData),
                        $class,
                        $body
                    );
                }
            } catch (\Exception $e) {
                // Fallback au client-side
            }
        }

        // Fallback client-side
        return sprintf(
            '<div id="%s" data-page="%s" class="%s"></div>',
            $id,
            htmlentities($encodedPageData),
            $class
        );
    }
}
