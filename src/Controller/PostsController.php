<?php

declare(strict_types=1);

namespace App\Controller;

use App\Controller\Component\CustomPaginator;
use Cake\ORM\TableRegistry;
use Cake\I18n\DateTime;

class PostsController extends AppController
{

    public function index()
    {
        $postsTable = TableRegistry::getTableLocator()->get('Posts');
        $search = $this->request->getQuery('search') ?? '';
        $query = $postsTable->find()->select(['id', 'title', 'body'])->where(['OR' => [
            'title LIKE' => "%{$search}%",
            'body LIKE' => "%{$search}%"
        ]]);
        $paginator = new CustomPaginator();
        $posts = $paginator->paginate($query, ['limit' => 5, 'page' => $this->request->getQuery('page')]);
        $this->set([
            'time' => DateTime::now()->i18nFormat('HH:mm:ss'),
            'posts' => [
                'data' => $posts,
                'paging' => $paginator->getPagingParams(),
            ],
            'filters' => $search
        ]);
    }

    public function show($id = null)
    {
        $post = $this->Posts->get($id, contain: []);
        $this->set(compact('post'));
    }
}
