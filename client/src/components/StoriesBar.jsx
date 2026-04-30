import { useEffect, useState } from "react";
import { dummyStoriesData } from "../assets/assets";
import AddStoryCard from "../components/AddStoryCard";
import StoryCard from "./StoryCard";
import StoryModal from "./StoryModal";
import StoryViewer from "./StoryViewer";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "swiper/css/navigation";

const StoriesBar = () => {
  const [stories, setStories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [viewStory, setViewStory] = useState(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const fetchStories = async () => {
    setStories(dummyStoriesData);
  };

  useEffect(() => {
    fetchStories();
  }, []);

  return (
    <>
      <div className="relative w-full min-w-0 overflow-hidden">
        <button
          className={`custom-prev ${
            isBeginning ? "hidden" : "absolute"
          } left-2 sm:left-3 md:left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/50 p-1.5 sm:p-2 text-white shadow hover:bg-black/70`}
        >
          <ChevronLeft className="size-4 sm:size-5" />
        </button>

        <button
          className={`custom-next ${
            isEnd ? "hidden" : "absolute"
          } right-2 sm:right-3 md:right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/50 p-1.5 sm:p-2 text-white shadow hover:bg-black/70`}
        >
          <ChevronRight className="size-4 sm:size-5" />
        </button>

        <Swiper
          modules={[FreeMode, Pagination, Navigation]}
          className="mySwiper w-full min-w-0"
          navigation={{
            prevEl: ".custom-prev",
            nextEl: ".custom-next",
          }}
          onInit={() => {
            setIsBeginning(true);
            setIsEnd(false);
          }}
          onSlideChange={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          onReachBeginning={() => {
            setIsBeginning(true);
            setIsEnd(false);
          }}
          onReachEnd={() => {
            setIsEnd(true);
            setIsBeginning(false);
          }}
          onFromEdge={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          breakpoints={{
            0: {
              slidesPerView: 2.5,
              spaceBetween: 6,
            },
            480: {
              slidesPerView: 3.4,
              spaceBetween: 3,
            },
            640: {
              slidesPerView: 4.2,
              spaceBetween: 8,
            },
            768: {
              slidesPerView: 5,
              spaceBetween: 8,
            },
            1024: {
              slidesPerView: 5.6,
              spaceBetween: 3,
            },
          }}
        >
          <SwiperSlide>
            <AddStoryCard setShowModal={setShowModal} />
          </SwiperSlide>

          {stories.map((story) => (
            <SwiperSlide key={story.id}>
              <StoryCard story={story} setViewStory={setViewStory} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {showModal && (
        <StoryModal setShowModal={setShowModal} fetchStories={fetchStories} />
      )}

      {viewStory && (
        <StoryViewer viewStory={viewStory} setViewStory={setViewStory} />
      )}
    </>
  );
};

export default StoriesBar;
