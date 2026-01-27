<?php
declare(strict_types=1);

namespace App\Test\TestCase\Form;

use App\Form\ContactForm;
use Cake\TestSuite\TestCase;

/**
 * App\Form\ContactForm Test Case
 */
class ContactFormTest extends TestCase
{
    /**
     * Test subject
     *
     * @var \App\Form\ContactForm
     */
    protected $ContactForm;

    /**
     * setUp method
     *
     * @return void
     */
    protected function setUp(): void
    {
        parent::setUp();
        $this->ContactForm = new ContactForm();
    }

    /**
     * tearDown method
     *
     * @return void
     */
    protected function tearDown(): void
    {
        unset($this->ContactForm);

        parent::tearDown();
    }
}
