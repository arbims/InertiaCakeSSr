<?php
declare(strict_types=1);

namespace Inertia\Ssr;

use Cake\Core\Configure;
use Cake\Http\Client;

class HttpGateway implements Gateway
{
    protected $client;

    public function __construct()
    {
        $this->client = new Client();
    }

    public function dispatch(array $page): ?Response
    {
        $config = Configure::read('SSR', []);
        
        if (!($config['enabled'] ?? false)) {
            return null;
        }

        $url = $config['serverUrl'] ?? 'http://127.0.0.1:13715/render';

        try {
            $response = $this->client->post($url, json_encode($page), [
                'type' => 'json',
                'headers' => [
                    'Content-Type' => 'application/json',
                    'Accept' => 'application/json',
                ],
                'timeout' => $config['timeout'] ?? 3,
            ]);

            if (!$response->isOk()) {
                return null;
            }

            $data = $response->getJson();
            
            if (empty($data)) {
                return null;
            }

            $head = is_array($data['head'] ?? []) 
                ? implode("\n", $data['head']) 
                : ($data['head'] ?? '');

            return new Response($head, $data['body'] ?? '');
            
        } catch (\Exception $e) {
            return null;
        }
    }
}

