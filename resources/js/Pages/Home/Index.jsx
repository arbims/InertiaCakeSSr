import { Link } from '@inertiajs/react'
export default function Index({ data }) {
    return (
        <div>
            <h1>{data.title}</h1>
            <p>{data.description}</p>
        </div>
    )
}