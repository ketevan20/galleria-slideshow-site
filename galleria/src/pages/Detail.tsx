import { useNavigate, useParams } from "react-router-dom"
import Footer from "../components/Footer/Footer"
import data from "../data/data.json"
import Modal from 'react-modal';
import { useState } from "react";
import { useSwipeable } from "react-swipeable";


const Detail = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const currentArtwork = data.find(item => item.name === name);
  console.log(currentArtwork);

  const handlers = useSwipeable({
    onSwipedLeft: () => {
     if(currentArtwork && currentArtwork.id < data.length) {
        const itemId = currentArtwork.id + 1;
        const item = data.find(item => item.id === itemId );
        navigate(`/details/${item?.name}`)
      }
    },
    onSwipedRight: () => {
      if(currentArtwork && currentArtwork.id > 1) {
        const itemId = currentArtwork.id - 1;
        const item = data.find(item => item.id === itemId );
        navigate(`/details/${item?.name}`)
      }
    },
    trackMouse: false,
    trackTouch: true
  });

  return (
    <div {...handlers} className="w-full h-full relative">
      <Modal
        isOpen={isOpen}
        onRequestClose={() => setIsOpen(false)}
        ariaHideApp={false}
        style={{
          overlay: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          },
          content: {
            backgroundColor: 'transparent',
            border: 'none',
            padding: 0,
            inset: 'auto',
            width: 'fit-content',
            height: 'fit-content',
            position: 'relative',
          }
        }}
        >
          <div className={'flex flex-col gap-8 items-center justify-center'}>
          <button 
            onClick={() => setIsOpen(false)}
            className="
              transition-colors hidden
            "
          >
            CLOSE
          </button>
          <img 
            src={currentArtwork?.images.gallery} 
            alt="" 
            className="object-contain"
          />
        </div>

      </Modal>

      <div className="w-[95%] max-w-[1360px] mx-auto my-20 flex gap-9 max-xl:flex-col max-sm:my-6">
        
        <div className="flex-1 h-[624px] relative">
          <div className="relative w-[475px] max-sm:w-full">
            <img className="w-full" src={currentArtwork?.images.hero.large} alt="" />
            <button onClick={() => setIsOpen(true)} className="
              absolute bottom-4 left-4
              flex gap-4 items-center
              p-3.5
              bg-[rgba(0,0,0,0.68)] text-white
              cursor-pointer
              hover:bg-[rgba(255,255,255,0.2)]
              max-sm:top-4 max-sm:bottom-[unset]
            "
            >
                <img src="/assets/shared/icon-view-image.svg" alt="" />
                <p className="text-[10px] tracking-[2px] leading-[120%] uppercase">View Image</p>
            </button>
          </div>

          <div className="absolute top-0 right-0 max-w-[445px] pl-[65px] pb-16 bg-white max-xl:left-[415px]! max-lg:left-[243px]! max-sm:w-[70%] max-sm:bottom-0! max-sm:top-[unset] max-sm:p-6 max-sm:left-0! max-sm:translate-y-[50%]">
            <p className="text-black font-bold text-[56px] leading-[115%] tracking-0 max-sm:text-[24px]">{currentArtwork?.name}</p>
            <p className="text-[rgba(125,125,125,1)] font-normal leading-[135%] mt-6">{currentArtwork?.artist.name}</p>
          </div>
          <img className="absolute bottom-0 left-[500px] max-md:right-0! max-md:left-[unset] max-sm:translate-y-[50%] max-sm:w-16" src={currentArtwork?.artist.image} alt="" />
        </div>

        <div className="max-w-[475px] h-[560px] relative !max-xl:w-full max-xl:max-w-none">
          <p className="text-[rgba(243,243,243,1)] text-[200px] font-bold leading-[100%] tracking-[-0.2px] max-sm:text-[100px] max-sm:text-end">{currentArtwork?.year}</p>
          <div className="absolute w-[350px] text-[rgba(125,125,125,1)] bottom-0 top-[110px] left-0 flex flex-col justify-between max-xl:w-[70%] max-xl:left-[50%] max-xl:translate-x-[-50%] max-sm:w-full max-xl:justify-normal">
            <p className="text-[14px] font-bold leading-[200%] tracking-[-0.25px]">{currentArtwork?.description}</p>
            <a href={currentArtwork?.source} target="_blank" className="text-[9px] font-bold leading-[125%] tracking-[2px] max-xl:mt-16 hover:text-black">Go To Source</a>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

export default Detail

{/* <div className="w-[95%] max-w-[1360px] h-full my-20 mx-auto relative">

        <div className="relative h-full">
          <img className="w-[475px] y-[560px]" src={currentArtwork?.images.hero.large} alt="" />
          <div className="absolute top-0 left-[403px] w-[445px] h-auto bg-white pl-[65px] pb-16">
            <p className="text-black font-bold text-[56px] leading-[115%] tracking-0 max-sm:text-[24px]">{currentArtwork?.name}</p>
            <p className="text-[rgba(125,125,125,1)] font-normal leading-[135%] mt-6">{currentArtwork?.artist.name}</p>
          </div>
          <img className="absolute left-[499px] bottom-0 translate-y-[50%]" src={currentArtwork?.artist.image} alt="" />
        </div>

        <div className="absolute right-0 top-0 w-[476px]">
          <p className="text-[rgba(243,243,243,1)] text-[200px] font-bold leading-[100%] tracking-[-0.2px]">{currentArtwork?.year}</p>
          <p>{currentArtwork?.description}</p>
        </div>
      </div> */}