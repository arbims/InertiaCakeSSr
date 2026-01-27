import { router, usePage } from "@inertiajs/react";
import { useState } from "react";

export default function Contact({ contact: data }) {

    let page = usePage();
    let props = page.props;
    const { flash, _csrfToken } = props;

    const [processing, setProcessing] = useState(false);

    const [form, setForm] = useState({
        name: data.name || '',
        email: data.email || '',
        message: data.message || '',
    });

    const SendContact = (e) => {
        e.preventDefault();
        router.post('/contact', form, {
            headers: { 'X-CSRF-Token': _csrfToken },
            onStart: () => {
                setProcessing(true);
            },
            onSuccess: () => {
                setForm({
                    name: '',
                    email: '',
                    message: '',
                });
            },
            onFinish: () => {
                setProcessing(false);
            }
        });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
};


    return (
        <div className="mt-10">
            <form className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow-md" onSubmit={SendContact} method="POST">
                <h1 className="text-3xl font-bold mb-6 text-gray-800">Contact Us</h1>
                <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2" htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2" htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2" htmlFor="message">Message</label>
                    <textarea
                        id="message"
                        rows={4}
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    ></textarea>
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors">
                    Send Message
                </button>
            </form>
        </div>
    )
}