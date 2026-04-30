import moment from "moment";

const StoryCard = ({ story, setViewStory }) => {
  return (
    <div
      onClick={() => setViewStory(story)}
      className="relative w-30 h-40 rounded-lg shadow cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-200 bg-linear-to-b from-indigo-500 to-purple-600 hover:from-indigo-700 hover:to-purple-800 active:scale-95"
    >
      <img
        src={story.user.profile_picture}
        alt="profile image"
        className="absolute size-8 top-3 left-3 z-10 rounded-full ring ring-gray-100 shadow"
      />

      <p className="absolute top-18 left-3 z-10 text-white/60 text-sm truncate max-w-24">
        {story.content}
      </p>

      <p className="absolute bottom-1 right-2 z-10 text-white text-xs">
        {moment(story.createdAt).fromNow()}
      </p>

      {story.media_type !== "text" && (
        <div className="absolute inset-0 z-0 rounded-lg bg-black overflow-hidden">
          {story.media_type === "image" ? (
            <img
              src={story.media_url}
              alt="image story"
              className="h-full w-full object-cover opacity-70 transition duration-500 hover:scale-110 hover:opacity-80"
            />
          ) : (
            <video
              src={story.media_url}
              className="h-full w-full object-cover opacity-70 transition duration-500 hover:scale-110 hover:opacity-80"
            />
          )}
        </div>
      )}
    </div>
  );
};

export default StoryCard;
