<?php
declare(strict_types=1);

use Migrations\BaseSeed;

/**
 * PostSeed seed.
 */
class PostSeedSeed extends BaseSeed
{
    /**
     * Run Method.
     *
     * Write your database seeder using this method.
     *
     * More information on writing seeds is available here:
     * https://book.cakephp.org/migrations/4/en/seeding.html
     *
     * @return void
     */
    public function run(): void
    {
        for ($i = 1; $i <= 10; $i++)  {
            $data = [
                'title' => 'First Post' . $i,
                'body' => 'This is the body of the first post. lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit.',
                'img' => 'https://picsum.photos/seed/'. $i .'/400/250',
                'created' => date('Y-m-d H:i:s'),
                'modified' => date('Y-m-d H:i:s'),   
            ];

            $table = $this->table('posts');
            $table->insert($data)->save();
        }
    }
}
