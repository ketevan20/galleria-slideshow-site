import { Link } from "react-router-dom";
import { useEffect } from "react";

const ErrorPage = () => {
  // Optional: Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full bg-white">
      {/* Main Error Content */}
      <main className="max-w-[1360px] mx-auto px-4 py-20">
        <div className="text-center max-w-2xl mx-auto">
          {/* Error Number - styled like your artwork titles */}
          <div className="mb-10">
            <h2 className="font-['Libre_Baskerville'] text-[180px] leading-none font-bold text-gray-200 max-md:text-[120px] max-sm:text-[80px]">
              404
            </h2>
          </div>

          {/* Error Message */}
          <div className="mb-12">
            <h3 className="font-['Libre_Baskerville'] text-[32px] font-bold mb-4 max-sm:text-[24px]">
              Artwork Not Found
            </h3>
            <p className="text-[rgba(125,125,125,1)] text-lg leading-relaxed max-sm:text-base">
              The masterpiece you're looking for seems to have been moved or doesn't exist. 
              Perhaps it's in another exhibition.
            </p>
          </div>

          {/* Artwork Preview (Optional) */}
          <div className="mb-12">
            <div className="inline-block relative group">
              <div className="w-64 h-64 bg-gray-100 rounded-lg overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-gray-300 text-6xl">?</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-black/80 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="font-bold text-[20px] mb-2">Unknown Artwork</p>
                <p className='text-[13px] opacity-75 font-normal'>Unknown Artist</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              to="/"
              className="group relative bg-black text-white px-8 py-4 font-['Libre_Baskerville'] font-bold text-sm tracking-[2.5px] uppercase hover:bg-gray-800 transition-colors duration-300 inline-flex items-center"
            >
              RETURN TO GALLERY
              <span className="ml-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">→</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ErrorPage;