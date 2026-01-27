<?php

declare(strict_types=1);

namespace App\Controller;

use App\Form\ContactForm;

class HomeController extends AppController
{

    public function index()
    {
        $data = [
            'title' => 'Home',
            'description' => 'Home page',
        ];
        $this->set(compact('data'));
    }

    public function test()
    {
        $data = [
            'title' => 'Test',
            'description' => 'Test page',
        ];
        $this->set(compact('data'));
    }

    public function about()
    {
        $data = [
            'title' => 'About',
            'description' => 'About us page',
        ];
        $this->set(compact('data'));
    }

    public function contact()
    {
        $contact = new ContactForm();

        if ($this->request->is('post')) {
            $data = $this->request->getData();

            if ($contact->execute($data)) {
                $this->Flash->success('Your message has been sent successfully.');

                return $this->redirect(['action' => 'contact']);
            } else {
                $this->Flash->error('There were some errors in your submission. Please correct them and try again.');
                $this->set([
                    'errors' => $contact->getErrors()
                ]);
            }
        }

        $this->set(compact('contact'));
    }
}
