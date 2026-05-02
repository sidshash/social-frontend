import { useEffect, useState } from "react";
import api from "../api/apiClient";
import Post from "../components/Post";
const Home = () => {
  const [posts, setPosts] = useState([]);
    useEffect(() => {
        api.get("/posts?type=feed").then((res) => {
            setPosts(res.data);
            console.log(res.data);
        });
    }, []);
  return (
        <div className="flex flex-col h-full">
            <div>
                <h1 className="text-center text-lg font-bold border-b-1 border-gray-500">Home</h1>
            </div>
            <div className="flex flex-col h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-black scrollbar-thumb-rounded-full">
                {
                    posts.map((post, index) => (
                        <Post key={index} post={post} />
                    ))  
                }
            </div>
        </div>
  )
}

export default Home