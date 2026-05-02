import { useState } from "react"
import api from "../api/apiClient"

export default function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = async () => {
        await api.post('/login', { username, password })
    }
    return (
        <div className="flex items-center justify-center h-screen text-white bg-black">
            <div className="flex flex-col gap-4 items-center p-4 bg-gray-800 rounded-lg">
                <h1 className="text-xl font-bold">Login</h1>
                <div className="flex flex-col gap-2">
                    <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
                    <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" />
                    <button onClick={handleLogin} className="bg-blue-500 rounded-md" type="submit">Login</button>
                    <a className="text-gray-500 hover:underline" href="/register">
                        Don't have an account? Register
                    </a>
                </div>
            </div>
        </div>
    )
}