import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion } from "motion/react"

const Header = () => {
  const location = useLocation();
  const [path, setPath] = useState("details/Starry Night");
  

  useEffect(()=> {
    if(location.pathname !== "/") {
      console.log(location.pathname);
      setPath("/");
    } else {
      setPath("details/Starry Night");
    }
  }, [location])

  return (
    <header className="
      max-w-[1360px] w-[95%]
      mx-auto my-10
      pb-10
      relative
      overflow-hidden
      flex items-center justify-between
      max-md:mt-[30px] max-md:my-6 max-md:pb-6
    ">
      
      <Link to={"/"}>
        <img 
          className="max-md:h-8" 
          src="/assets/shared/logo.svg" 
          alt=""
        />
      </Link>

      <Link to={path}>
        <p className="text-[rgba(125,125,125,1)] font-bold text-[12px] leading-[125%] tracking-[2.5px] hover:text-[rgba(0,0,0,1)] hover:cursor-pointer max-sm:text-[9px] max-sm:tracking-[2px]">{path == "/" ? "STOP SLIDESHOW" : "START SLIDESHOW"}</p>
      </Link>

      <motion.div initial={{translateX: "100%"}} animate={{translateX: "0%"}} transition={{duration: 1.5, ease: "easeInOut"}} className="absolute bottom-0 right-0 w-[50%] h-px bg-[rgba(0,0,0,0.2)]"></motion.div>
      <motion.div initial={{translateX: "-100%"}} animate={{translateX: "0%"}} transition={{duration: 1.5, ease: "easeInOut"}} className="absolute bottom-0 left-0 w-[50%] h-px bg-[rgba(0,0,0,0.2)]"></motion.div>

    </header>

    // <div className="
    //   w-full
    //   max-w-[1360px]
    //   m-10 pb-10
    //   border-b border-b-[rgba(0,0,0,0.2)] 
    //   flex items-center justify-between 
    //   max-md:m-0 max-md:mb-[42px] max-md:mt-[30px] max-md:px-10! max-md:pb-6 
    //   max-sm:p-6 max-sm:mt-0!">
    //     <Link to={"/"}>
    //         <img 
    //           className="max-md:h-8" 
    //           src="/assets/shared/logo.svg" 
    //           alt=""
    //         />
    //     </Link>

    //     <p className="text-[rgba(125,125,125,1)] font-bold font-['Libre_Baskerville'] text-[12px] leading-[125%] tracking-[2.5px] hover:text-[rgba(0,0,0,1)] hover:cursor-pointer max-sm:text-[9px] max-sm:tracking-[2px]">START SLIDESHOW</p>
    // </div>
  )
}

export default Header