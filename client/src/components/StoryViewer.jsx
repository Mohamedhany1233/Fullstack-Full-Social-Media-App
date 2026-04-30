import { BadgeCheck, X } from "lucide-react";
import { useEffect, useState } from "react";

const StoryViewer = ({ viewStory, setViewStory }) => {
  const [progress, setProgress] = useState(0);

  // handle progress bar
  useEffect(() => {
    let closeTimer, progressInterval;

    if (viewStory && viewStory.media_type !== "video") {
      setProgress(0);

      const duration = 10000;
      const progressTime = 100;
      let elapsed = 0;

      progressInterval = setInterval(() => {
        elapsed += progressTime;
        setProgress((elapsed / duration) * 100);
      }, progressTime);

      // Close Story Timer
      closeTimer = setTimeout(() => {
        setViewStory(null);
      }, duration);
    }

    return () => {
      clearTimeout(closeTimer);
      clearTimeout(progressInterval);
    };
  }, [viewStory, setViewStory]);

  // handle closing story
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setViewStory(null);
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const handleCloseStory = () => {
    setViewStory(null);
  };

  if (!viewStory) return null;

  // the function that rendering the story content
  const renderContent = () => {
    switch (viewStory.media_type) {
      case "image": {
        return (
          <img
            src={viewStory.media_url}
            className="max-w-full max-h-screen object-contain"
          />
        );
      }
      case "video": {
        return (
          <video
            src={viewStory.media_url}
            className="max-h-screen"
            onEnded={() => setViewStory(null)}
            autoPlay
          />
        );
      }
      case "text": {
        return (
          <div className="w-full h-full flex items-center justify-center p-8 text-white text-2xl text-center">
            {viewStory.content}
          </div>
        );
      }

      default: {
        return null;
      }
    }
  };

  return (
    <div
      style={{
        backgroundColor:
          viewStory.media_type === "text"
            ? viewStory.background_color
            : "#00000",
      }}
      className="fixed inset-0 h-screen bg-black bg-opacity-90 z-200 flex items-center justify-center"
    >
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gray-700">
        <div
          className="h-full bg-white transition-all duration-100 linear"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
      {/* User Info - Top Left */}
      <div className="absolute top-4 left-4 flex items-center space-x-3 p-2 px-4 sm:p-4 sm:px-8 backdrop-blur-2xl rounded bg-black/50">
        <img
          src={viewStory.user?.profile_picture}
          className="size-7 sm:size-8 rounded-full object-cover border border-white"
          alt="profile_picture"
        />
        <div className="flex items-center gap-1.5 text-white font-medium ">
          <span>{viewStory.user?.full_name}</span>
          <BadgeCheck size={18} />
        </div>
      </div>

      {/* Close Button */}
      <button
        onClick={handleCloseStory}
        className="absolute top-4 right-4 text-white text-3xl font-bold focus:outline-none"
      >
        <X className="w-8 h-8 hover:scale-110 transition cursor-pointer" />
      </button>

      {/* Content Wrapper */}
      <div className="max-w-[92vw] max-h-[90vh] flex items-center justify-center">
        {renderContent()}
      </div>
    </div>
  );
};

export default StoryViewer;
