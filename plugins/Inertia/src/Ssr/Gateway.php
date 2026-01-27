<?php
declare(strict_types=1);

namespace Inertia\Ssr;

interface Gateway
{
    public function dispatch(array $page): ?Response;
}

