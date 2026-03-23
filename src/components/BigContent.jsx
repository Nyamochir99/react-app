import React from "react";

export const BigContent = ({
  header1,
  header2,
  but1,
  but2,
  bgImage,
  isBlue,
  isBottom,
}) => {
  return (
    <>
      {isBottom ? (
        <div
          style={{ backgroundImage: `url(${bgImage})` }}
          className={`w-full h-173 bg-cover bg-center flex flex-col items-center justify-end overflow-hidden`}
        >
          <div className="text-[55px] font-semibold leading-15 text-center text-black">
            {header1}
          </div>
          <div className="mt-1.5 mb-4 text-[28px] font-normal leading-8 text-center text-black">
            {header2}
          </div>
          <div className="mb-21.5 h-10.5 border rounded-full border-[#0071e3] bg-[#0071e3] flex items-center justify-center px-5.25 text-white">
            {but1}
          </div>
        </div>
      ) : (
        <div
          style={{ backgroundImage: `url(${bgImage})` }}
          className={`w-full h-173 bg-cover bg-center flex flex-col items-center justify-start overflow-hidden`}
        >
          <div className="mt-13.75 text-[55px] font-semibold leading-15 text-center text-white">
            {header1}
          </div>
          <div className="mt-1.5 text-[28px] font-normal leading-8 text-center text-white">
            {header2}
          </div>
          {isBlue ? (
            <div className="mt-4.75 flex gap-4">
              <div className="h-10.5 border rounded-full border-[#0071e3] bg-[#0071e3] flex items-center justify-center px-5.25 text-white">
                {but1}
              </div>
              <div className="h-10.5 border rounded-full border-[#0071e3] flex items-center justify-center px-5.25 text-[#0071e3]">
                {but2}
              </div>
            </div>
          ) : (
            <div className="mt-4.75 flex gap-4">
              <div className="h-10.5 border rounded-full border-white bg-white flex items-center justify-center px-5.25 text-black">
                {but1}
              </div>
              <div className="h-10.5 border rounded-full border-white flex items-center justify-center px-5.25 text-white">
                {but2}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
};
