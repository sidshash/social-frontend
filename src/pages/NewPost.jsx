import { useState } from "react";
import api from "../api/apiClient";

export default function NewPost() {
    const [content, setContent] = useState("");
    const handlePost = () => {
        api.post("/posts", { content }).then((res) => {
            console.log(res.data);
            setContent("");
        });
    }
    return (
        <div className="flex flex-col h-full">
            <div>
                <h1 className="text-center text-lg font-bold border-b-1 border-gray-500">New Post</h1>
            </div>
            <div className="flex flex-col h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-black scrollbar-thumb-rounded-full">
                <div className="border-1 bg-gray-800 rounded-lg border-gray-500 p-4 m-4 flex flex-col gap-2">
                    <textarea 
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="What's on your mind?"
                        className="bg-gray-700 rounded-lg p-4 text-white w-full h-24 resize-none"
                    ></textarea>
                    <button 
                        onClick={handlePost}
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4 ml-auto"
                    >
                        Post
                    </button>
                </div>
            </div>
        </div>
    )
}  