import { useNavigate, useParams } from "react-router-dom"
import Footer from "../components/Footer/Footer"
import data from "../data/data.json"
import Modal from 'react-modal';
import { useState } from "react";
import { useSwipeable } from "react-swipeable";
import { motion } from "motion/react"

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
    <div {...handlers} className="w-full h-full relative" >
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
          <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{duration: 2, ease: [0.22, 1, 0.36, 1]}} className={'flex flex-col gap-8 items-center justify-center'}>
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
        </motion.div>

      </Modal>

      <motion.div key={currentArtwork?.id} initial={{opacity: 0, scale: 0.95}} animate={{opacity: 1, scale: 1}} transition={{duration:1}} className="w-[95%] max-w-[1360px] mx-auto my-20 flex gap-9 max-xl:flex-col max-sm:my-6">
        
        <div className="flex-1 h-[624px] relative">
          <div className="relative w-[475px] max-sm:w-full">
            <motion.img key={currentArtwork?.id} initial={{opacity: 0, scale: 0.95}} animate={{opacity: 1, scale: 1}} transition={{duration:2}} className="w-full" src={currentArtwork?.images.hero.large} alt="" />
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
      </motion.div>
      
      <Footer />
    </div>
  )
}

export default Detail

//motion.p initial="hidden" animate="visible" transition={{staggerChildren: 0.05}} className="text-[14px] font-bold leading-[200%] tracking-[-0.25px]">{currentArtwork?.description.split("").map((char, index) => <motion.span key={index} variants={{hidden: { opacity: 0, y: 20 },visible: { opacity: 1, y: 0 },}} transition={{ duration: 0.01, ease: "easeOut"}} className="inline-block">{char === " " ? "\u00A0" : char}</motion.span>)}</motion.p>
