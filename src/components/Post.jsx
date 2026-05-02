import { IoMdHeart, IoMdHeartEmpty } from "react-icons/io";
import { MdComment } from "react-icons/md";
import api from "../api/apiClient";

export default function Post({ post }) {
  const handleLike = () => {
    // Implement like functionality here
    api.post(`/posts/${post.id}/like`).then((res) => {
      console.log(res.data);
    });
  };
  
  const handleComment = () => {
    //navigate to post view page
    window.location.href = `/posts/${post.id}`;
    console.log("Commented on post:", post.id);
  };
  return (
    <div
      className="border-1 bg-gray-800 rounded-lg border-gray-500 p-4 m-4 flex flex-col gap-2"
    >
      <div className="flex items-center gap-2">
        <div className="w-1/16 aspect-square rounded-full bg-gray-500 mb-2"></div>
        <h2 className="text-xl font-bold">{post.username}</h2>
      </div>
      <p>{post.content}</p>
        {/*like and comment count below the buttons*/}
      <div className="flex gap-2 ">
        <button onClick={handleComment} className=" hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mt-4 ml-2">
          <MdComment /> {post.comment_count}
        </button>
        <button onClick={handleLike} className=" hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mt-4">
          {post.liked_by_user ? <IoMdHeart color="red" /> : <IoMdHeartEmpty />} {post.like_count}
        </button>
      </div>
    </div>
  );
}
