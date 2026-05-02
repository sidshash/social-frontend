export default function Register() {
    return (
        <div className="flex items-center justify-center h-full">
            <div className="flex flex-col gap-4 items-center p-4 bg-gray-800 rounded-lg">
                <h1 className="text-xl font-bold">Register</h1>
                <div className="flex flex-col gap-2">
                    <input type="text" placeholder="Username" />
                    <input type="password" placeholder="Password" />
                    <button className="bg-blue-500 rounded-md" type="submit">Register</button>
                    <a className="text-gray-500 hover:underline" href="/login">
                        Already have an account? Login
                    </a>
                </div>
            </div>
        </div>
    )
}