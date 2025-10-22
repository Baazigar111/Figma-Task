import { useState, useRef } from "react";

const widgetClasses = "bg-[#232830]/90 rounded-2xl shadow-[0_2px_18px_0_rgba(30,33,36,0.4)] w-full max-w-2xl p-8 relative flex flex-col";
const SAMPLE_IMAGES = [
  "https://images.unsplash.com/photo-1465101162946-4377e57745c3?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80"
];

export default function GalleryWidget() {
  const [images, setImages] = useState(SAMPLE_IMAGES);
  const [startIndex, setStartIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(null);
  const sliderRef = useRef();

  const visibleImages = images.slice(startIndex, startIndex + 3);
  const canGoLeft = startIndex > 0;
  const canGoRight = startIndex + 3 < images.length;

  // Advanced slider effect (translate for entry/exit)
  const handleLeft = () => {
    if (canGoLeft && sliderRef.current) {
      setSlideDirection("left");
      setTimeout(() => {
        setStartIndex(startIndex - 1);
        setSlideDirection(null);
      }, 350);
    }
  };
  const handleRight = () => {
    if (canGoRight && sliderRef.current) {
      setSlideDirection("right");
      setTimeout(() => {
        setStartIndex(startIndex + 1);
        setSlideDirection(null);
      }, 350);
    }
  };
  const handleAddImage = () =>
    setImages([...images, `https://picsum.photos/seed/${images.length + 1}/340/210`]);

  return (
    <div className={widgetClasses}>
      {/* Top Left: Question Icon */}
      <div className="absolute top-5 left-5 flex items-center justify-center w-7 h-7">
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="#9CA3AF"
                        strokeWidth="1.5"
                        fill="none"
                    />
                    <text
                        x="12"
                        y="16"
                        textAnchor="middle"
                        fontSize="14"
                        fontFamily="Arial, sans-serif"
                        fill="#9CA3AF"
                    >
                        ?
                    </text>
                </svg>
            </div>
      {/* Controls section */}
      <div className="flex w-full items-center gap-5 px-2 pt-2 mb-7">
        {/* Gallery icon: large, non-hoverable */}
        <p
          className="bg-[#17191B] text-white px-10 py-3 rounded-[8px] font-extrabold text-lg shadow-md select-none"
          style={{
            minWidth: 150,
            fontSize: '1.18rem',
            cursor: 'default',
            boxShadow: '0 1.5px 6px rgba(32,35,37,0.18)'
          }}
          tabIndex={-1}
          disabled
        >
          Gallery
        </p>
        <div className="flex-1" />
        {/* Add Image icon */}
        <button
          className="relative px-4 py-8 rounded-full font-bold text-xs flex items-center justify-center"
          style={{
            background: 'rgba(102,111,126,0.34)',
            boxShadow: '0 4px 15px rgba(0,0,0,0.09)',
            border: '1px solid rgba(180,186,199,0.13)',
            minWidth: 72,
            color: '#fff',
            fontWeight: 700,
            letterSpacing: 1
          }}
          onClick={handleAddImage}
        >
          + ADD IMAGE
        </button>
        {/* Left Arrow */}
        <button
          className="w-10 h-10 rounded-full flex items-center justify-center border-0 mx-0 bg-[#17191B] text-white shadow-md"
          style={{ fontSize: "1.00rem" }}
          onClick={handleLeft}
          disabled={!canGoLeft}
        >
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="#17191B"/>
            <polyline
              points="14 8 10 12 14 16"
              fill="none"
              stroke="#fff"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>&lt;
        </button>
        {/* Right Arrow */}
        <button
          className="w-10 h-10 rounded-full flex items-center justify-center bg-[#17191B] text-white shadow-md"
          style={{ fontSize: "1.00rem" }}
          onClick={handleRight}
          disabled={!canGoRight}
        >
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="#17191B"/>
            <polyline
              points="10 8 14 12 10 16"
              fill="none"
              stroke="#fff"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>&gt;
        </button>
      </div>
      {/* Gallery Images, advanced slider effect */}
      <div
        ref={sliderRef}
        className={`grid grid-cols-3 gap-7 px-2 pb-2 relative
          transition-transform duration-400 ease-in-out
          ${slideDirection === "left" ? "-translate-x-32 opacity-50" : ""}
          ${slideDirection === "right" ? "translate-x-32 opacity-50" : ""}
        `}
        style={{ minHeight: 148 }}
      >
        {visibleImages.map((img, idx) => (
          <div key={idx}
            className="bg-[#22252B] rounded-xl flex items-center justify-center shadow-lg overflow-hidden"
            style={{ minHeight: 107, minWidth: 107, height: 140 }}>
            <div className="group w-full h-full flex items-center justify-center">
              <img
                src={img}
                alt="gallery"
                className="w-full h-full object-cover rounded-xl transition-all duration-300
                  grayscale group-hover:scale-105 group-hover:grayscale-0 group-hover:shadow-xl"
                style={{ minHeight: 107, minWidth: 107, height: 140 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
