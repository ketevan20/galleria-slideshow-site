import { Link } from 'react-router-dom';
import data from '../data/data.json'
import { motion } from "motion/react"

const Home = () => {
  return (
    <div className="w-full">
      <div className="max-w-[1360px] w-[95%] mx-auto columns-4 gap-10 max-[1384px]:columns-3 max-md:columns-2 max-sm:columns-1">
        {
          data.map(e => (
            <motion.div key={e.name} initial={{opacity: 0.4, scale: 0.8}} whileInView={{opacity: 1, scale:1}} transition={{duration:1}}>
              <Link  to={`/details/${e.name}`}>
              <div className='relative group hover:cursor-pointer'>
                <img
                  src={e.images.thumbnail}
                  className="w-full mb-10 opacity-100 group-hover:opacity-70 transition-opacity duration-900"
                  alt={e.name}
                  loading="lazy"
                />
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-linear-to-t from-black/80 to-transparent text-white tracking-0 opacity-0 group-hover:opacity-100 transition-opacity duration-900 max-md:opacity-100">
                  <p className="font-bold text-[24px] mb-2">{e.name}</p>
                  <p className='text-[13px] opacity-[75.28%] font-normal'>{e.artist.name}</p>
                </div>
              </div>
            </Link>
            </motion.div>
          ))
        }
      </div>
    </div>
  );
};

export default Home;
