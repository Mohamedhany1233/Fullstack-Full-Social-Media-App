import { Eye, EyeOffIcon, MessageSquare } from "lucide-react";
import { dummyConnectionsData } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

const Messages = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative bg-slate-50 h-full overflow-y-auto">
      <div className="max-w-6xl mx-auto p-6 h-sc">
        {/* Title & subtitle*/}
        <Header title="Messages" subtitle="Talk To your friends and family" />
        {/* Connected Users */}
        <div className="flex flex-col gap-3">
          {dummyConnectionsData.map((user) => (
            <div
              key={user._id}
              className="max-w-xl flex gap-5 p-6 bg-white shadow rounded-md"
            >
              <img
                src={user.profile_picture}
                alt="profile picture"
                className="rounded-full size-12 mx-auto object-cover"
              />
              <div className="flex-1 ">
                <p className="font-medium text-slate-700">{user.full_name}</p>
                <p className="text-slate-500">@{user.username}</p>
                <p className="text-sm text-gray-700">{user.bio}</p>
              </div>

              <div className="flex flex-col gap-2 mt-4">
                <button
                  onClick={() => navigate(`/messages/${user._id}`)}
                  className="cursor-pointer size-10 flex items-center justify-center text-sm rounded bg-slate-100 hover:bg-slate-200 text-slate-800 active:scale-95 transition gap-1"
                >
                  <MessageSquare
                    className="w-4 h-4"
                    onClick={() => navigate(`/messages/${user._id}`)}
                  />
                </button>
                <button className="cursor-pointer size-10 flex items-center justify-center text-sm rounded bg-slate-100 hover:bg-slate-200 text-slate-800 active:scale-95 transition gap-1">
                  <Eye
                    className="w-4 h-4"
                    onClick={() => navigate(`/profile/${user._id}`)}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Messages;
