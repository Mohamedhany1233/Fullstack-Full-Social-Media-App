import { useEffect, useState } from "react";
import { assets, dummyPostsData } from "../assets/assets";
import Loading from "../components/Loading";
import StoriesBar from "../components/StoriesBar";
import PostCard from "../components/PostCard";
import RecentMessages from "../components/RecentMessages";

const Feed = () => {
  const [feeds, setFeeds] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFeeds = async () => {
    setFeeds(dummyPostsData);
    setLoading(false);
  };

  useEffect(() => {
    fetchFeeds();
  }, []);

  return !loading ? (
    <div className="flex max-w-screen justify-center h-full py-10 gap-8 p-3 ">
      {/* middle container (posts & StoriesBar) */}
      <div className="post-cards overflow-y-auto">
        {/* Stories and post list */}
        <div className="lg:max-w-3xl">
          <StoriesBar />
          <div className="pt-6 space-y-6 h-3">
            {feeds.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        </div>
      </div>
      {/* Right sidebar */}
      <div className="max-w-[25%] max-[1300px]:hidden md:ml-6">
        <div className="bg-white text-xs p-4 rounded-md inline-flex flex-col gap-2 shadow">
          <h3 className="text-slate-800 font-semibold">Sponsored</h3>
          <img
            className="w-full"
            src={assets.sponsored_img}
            alt="sponsored img"
          />
          <p className="text-slate-600">Email Marketing</p>
          <p className="text-slate-400 ">
            Supercharge your marketing with a powerful, ease-to-use platform
            built for results .
          </p>
        </div>
        <RecentMessages />
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default Feed;
