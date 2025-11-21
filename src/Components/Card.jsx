import React, { useState } from 'react';
import { FcLike } from "react-icons/fc";
import { FcLikePlaceholder } from "react-icons/fc";
import { toast } from 'react-toastify';

const Card = ({ arr }) => {
  const [likedItems, setLikedItems] = useState([]);
  const clickHandel = (id) => {
    if (likedItems.includes(id)) {
      setLikedItems((prev) => prev.filter((cid) => cid !== id));
      toast.warn("Like removed");
    } else {
      setLikedItems((prev) => [...prev, id]);
      toast.success("Like successful");
    }
  };

  return (
    <div className="flex flex-wrap justify-center gap-4">
      {arr.map((item) => {
        return (
          <div
            className="bg-bgDark bg-opacity-80 w-[300px] rounded-md overflow-hidden"
            key={item.id}
          >
          <img className="w-full h-[200px]  object-center object-fill" src={item.image.url} />

            <div className="p-4 relative">
              <div className="absolute top-[-20px] right-4 rounded-full w-[40px] h-[40px] bg-white grid place-items-center">
                <button onClick={() => clickHandel(item.id)}>
                  {likedItems.includes(item.id) ? (
                    <FcLike fontSize="1.75rem" />
                  ) : (
                    <FcLikePlaceholder fontSize="1.75rem" />
                  )}
                </button>
              </div>
              <h2 className="text-white text-lg font-semibold leading-6">
                {item.title}
              </h2>
              <p className="mt-2 text-white">
                {item.description.length > 100
                  ? item.description.substring(0, 100) + "..."
                  : item.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Card;


