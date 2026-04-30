import { ArrowLeft, Sparkle, TextIcon, Upload } from "lucide-react";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

const StoryModal = ({ setShowModal, fetchStories }) => {
  const bgColors = [
    "#4f46e5",
    "#7c3aed",
    "#db2777",
    "#e11d48",
    "#ca8a04",
    "#0d9488",
  ];

  const [media, setMedia] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [mode, setMode] = useState("text");
  const [bg, setBg] = useState(bgColors[0]);
  const [storyText, setStoryText] = useState("");

  const handleMediaUpload = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      setMedia(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleCreateStory = async () => {};

  // handle closing Story Modal
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setShowModal(false);
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <div className="fixed top-0 right-0 left-0 z-110 min-h-screen text-white flex items-center justify-center p-4">
      {/* Overlay Background */}
      <div
        className="bg-black/80 backdrop-blur fixed w-full h-full -z-1"
        onClick={() => {
          setShowModal(false);
        }}
      />

      <div className="w-full max-w-md z-200">
        <div className="text-center mb-4 flex items-center justify-between">
          <button
            onClick={() => setShowModal(false)}
            className="text-white p-2 cursor-pointer"
          >
            <ArrowLeft />
          </button>
          <h2 className="text-lg font-semibold">Create Story</h2>
          <span className="w-10"></span>
        </div>
        {/* story content */}
        <div
          className="rounded-lg h-96 flex items-center justify-center relative"
          style={{ backgroundColor: bg }}
        >
          {/* Show text Story */}
          {mode === "text" && (
            <textarea
              placeholder="What's on your mind?"
              className="bg-transparent text-white w-full h-full p-6 text-lg resize-none focus:outline-none"
              onChange={(e) => setStoryText(e.target.value)}
              value={storyText}
            />
          )}
          {/* Show Video/image Story */}
          {mode === "media" && previewUrl ? (
            media?.type.startsWith("image") ? (
              <img
                src={previewUrl}
                alt="story preview"
                className="object-contain max-h-full"
              />
            ) : media?.type.startsWith("video") ? (
              <video
                src={previewUrl}
                className="object-contain max-h-full"
                controls
              />
            ) : null
          ) : null}
        </div>
        {/* background Color Handlers */}
        <div className="flex mt-4 gap-2">
          {bgColors.map((color) => (
            <button
              className="w-6 h-6 rounded-full ring cursor-pointer"
              key={color}
              style={{ backgroundColor: color }}
              onClick={() => setBg(color)}
            />
          ))}
        </div>
        {/* Add Story  */}
        <div className="flex gap-2 mt-4">
          {/* add text Story */}
          <button
            onClick={() => {
              setMode("text");
              setMedia(null);
              setPreviewUrl(null);
            }}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-2 p-2 rounded ${mode === "text" ? "bg-white text-black" : "bg-zinc-800"}`}
          >
            <TextIcon size={18} /> Text
          </button>
          {/* Add Video/image Story */}
          <label
            className={`flex flex-1 items-center justify-center gap-2 p-2 rounded cursor-pointer ${mode === "media" ? "bg-white text-black" : "bg-zinc-800"}`}
          >
            <input
              onChange={(e) => {
                handleMediaUpload(e);
                setMode("media");
              }}
              type="file"
              accept="image/*, video/*"
              className="hidden"
            />
            <Upload size={18} /> Photo/Video
          </label>
        </div>
        <button
          onClick={() =>
            toast.promise(handleCreateStory(), {
              loading: "Saving...",
              success: <p>Story Added!</p>,
              error: (e) => <p>{e.message}</p>,
            })
          }
          className="flex items-center justify-center gap-2 text-white py-3 mt-4 w-full rounded bg-linear-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 active:scale-75 transition cursor-pointer"
        >
          <Sparkle size={18} /> Create A Story
        </button>
      </div>
    </div>
  );
};

export default StoryModal;
