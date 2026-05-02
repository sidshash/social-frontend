export default function Comment({ comment }) {
    return (
        <div className="border-1 bg-gray-800 rounded-lg border-gray-500 p-4 m-4">
            <div className="flex items-center gap-2">
                <div className="w-1/16 aspect-square rounded-full bg-gray-500 mb-2"></div>
                <h2 className="text-xl font-bold">{comment.username}</h2>
            </div>
            <p>{comment.content}</p>
        </div>
    );
}
