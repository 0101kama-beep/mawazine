import stage1 from "./image/stage1.jpg";
import stage2 from "./image/stage2.jpg";
import stage3 from "./image/stage3.jpg"

import slide from './image/slide.png'

export const Header = () => {
  return (
  <div> 
     <div className='flex items-center justify-center '>
            <img src={slide} alt="" />
        </div>
        <div className=" text-[#F0A500] text-5xl flex justify-center items-center mt-5">
        <h1> Stages </h1>
      </div>
      <div className="h-110 w-108 flex  items-center gap-10   ">
        <img src={stage1}  />
        <img src={stage2}  />
        <img src={stage3} />

      </div>
        </div>
    
  );
};
