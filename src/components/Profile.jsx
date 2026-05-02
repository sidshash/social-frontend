import { useEffect, useState } from "react";
import api from "../api/apiClient";
const Profile = () => {

  const [user, setUser] = useState(false);
  useEffect(() => {
    api.get("/profile").then((res) => {
      setUser(res.data);
      console.log(res.data);
    });
  }, []);

  return (
    user &&
    <div className="flex flex-col gap-4 bg-black text-white p-4 flex-[0.25]">
    <div className="flex flex-col items-center">
      <div className="w-1/2 rounded-full bg-gray-500 aspect-square">
      </div>
        <h2 className="text-2xl font-bold mt-4">#{user.username}</h2>
        <div className="rounded-lg min-h-24 w-full bg-gray-800 p-4 mt-4">
            <p>{user.bio}</p>
        </div>
    </div>
    <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
      New Post
    </button>
    </div>
  )
}

export default Profile