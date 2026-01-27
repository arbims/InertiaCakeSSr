<?php
declare(strict_types=1);

namespace Inertia\Ssr;

class Response
{
    public $head;
    public $body;

    public function __construct(string $head, string $body)
    {
        $this->head = $head;
        $this->body = $body;
    }
}

