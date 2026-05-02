import { useEffect, useState } from "react";
import api from "../api/apiClient";
import { IoMdHeart, IoMdHeartEmpty } from "react-icons/io";
import { MdComment } from "react-icons/md";
import Comment from "../components/Comment";

export default function ViewPost() {
    const postId = window.location.pathname.split("/")[2];
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [commentContent, setCommentContent] = useState("");
    useEffect(() => {
        api.get(`/posts/${postId}`).then((res) => {
            setPost(res.data);
            console.log(res.data);
            api.get(`/posts/${postId}/comments`).then((res) => {
                setComments(res.data);
            });
        });
    }, [postId]);

      const handleLike = () => {
    // Implement like functionality here
    api.post(`/posts/${post.id}/like`).then((res) => {
      console.log(res.data);
    });
  };
  
  const handleComment = () => {
    // Implement comment functionality here
    api.post(`/posts/${post.id}/comments`, { content: commentContent }).then((res) => {
      console.log("Commented on post:", post.id);
      setCommentContent("");
    });
  };
  return (
    post &&
    <div className="flex flex-col h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-black scrollbar-thumb-rounded-full">
    <div
      className="border-1 bg-gray-800 rounded-lg border-gray-500 p-4 m-4 flex flex-col gap-2"
    >
      <div className="flex items-center gap-2">
        <div className="w-1/16 aspect-square rounded-full bg-gray-500 mb-2"></div>
        <h2 className="text-xl font-bold">{post.username}</h2>
      </div>
      <p>{post.content}</p>
      <div className="flex gap-2 ">
        <button className=" hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mt-4 ml-2">
          <MdComment />
        </button>
        <button onClick={handleLike} className=" hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mt-4">
          {post.liked_by_user ? <IoMdHeart color="red" /> : <IoMdHeartEmpty />}
        </button>
      </div>
      <p>Comments</p>
      {/* Add Comment Textbox */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Add a comment..."
          className="bg-gray-700 text-white placeholder:text-gray-500 border border-gray-500 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={commentContent}
          onChange={(e) => setCommentContent(e.target.value)}
        />
        <button
          onClick={handleComment}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
        >
          Comment
        </button>
      </div>
      {
        comments.map((comment) => (
          <Comment key={comment.id} comment={comment} />
        ))
      }
    </div>

    </div>
  );
}