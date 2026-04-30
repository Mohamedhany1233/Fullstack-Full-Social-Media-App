import { Plus } from "lucide-react";

import { SwiperSlide } from "swiper/react";

const AddStoryCard = ({ setShowModal }) => {
  return (
    <SwiperSlide
      onClick={() => setShowModal(true)}
      className="rounded-lg active:scale-95 shadow-sm min-w-30 max-w-30 max-h-40 aspect-[3/4] cursor-pointer hover:shadow-lg transition-all duration-100 border-2 border-dashed border-indigo-300 bg-linear-to-b from-indigo-50 to-white"
    >
      <div className="h-full flex flex-col items-center justify-center p-4">
        <div className="size-10 bg-indigo-500 rounded-full flex items-center justify-center mb-3">
          <Plus className="w-5 h-5 text-white" />
        </div>
        <p className="text-sm font-medium text-slate-700 text-center ">
          Create Story
        </p>
      </div>
    </SwiperSlide>
  );
};

export default AddStoryCard;
