import bgg1 from "../image/bgg1.png";
import bgg2 from "../image/bgg2.png";
import bgg3 from "../image/bgg3.png";
import bgg4 from "../image/bgg4.png"

<image />
export const Programmes = () => {
  return (
    <div className=" flex items-center justify-between py-6 w-11/12 m-auto gap-6" >
      <div
        className=" border-solid  border-[#F0A500] text-center w-80 h-130 flex items-center flex-col bg-[#0B0E14] border p-4 rounded-2xl 
                transition-all  hover:-translate-y-2 hover:scale-[1.05]  hover:duration-500
                hover:shadow-[0_10px_30px_rgba(243,198,119,0.2)] 
                hover:border-gold-500 cursor-pointer"
      >
        <h1 className=" text-[#F0A500] text-3xl py-3 hover:text-red-700  "> Friday 19 June </h1>
        <h2 className=" bg-red-600 w-30 rounded-2xl">old suisi </h2>
        <h3 className=" text-[#fffffF] text-3xl py-2">Dua Lipa</h3>
        <img className="w-60 h-60  " src={bgg1} alt="" />
        <h4 className=" text-yellow-200 text-4xl py-4"> SPECIAL PERFORMANCE</h4>
      </div>
      <div
        className="  border-solid  border-[#F0A500] text-center w-80 h-130 flex items-center flex-col bg-[#0B0E14] border p-4 rounded-2xl 
                transition-all  hover:-translate-y-2 hover:scale-[1.02] hover:duration-500
                hover:shadow-[0_10px_30px_rgba(243,198,119,0.2)] 
                hover:border-gold-500 cursor-pointer"
      >
        <h1 className=" text-[#F0A500] text-3xl py-3 hover:text-red-700   ">    Saturday  20 June</h1>
        <h2 className=" bg-red-600 w-30 rounded-2xl ">old suisi </h2>
        <h3 className=" text-[#ffffff] text-3xl py-2">TRAVIS SCOTT</h3>
        <img className="w-90 h-60  " src={bgg2} alt="" />
             <h4 className=" text-yellow-200 text-4xl py-4"> UTOPIA TOUR </h4>
      </div>
      <div
        className=" border-solid  border-[#F0A500] text-center w-80 h-130 flex items-center flex-col bg-[#0B0E14] border p-4 rounded-2xl 
                transition-all  hover:-translate-y-2 hover:scale-[1.02] hover:duration-500
                hover:shadow-[0_10px_30px_rgba(243,198,119,0.2)] 
                hover:border-gold-500 cursor-pointer"
      >
        <h1 className=" text-[#F0A500] text-3xl py-3 hover:text-red-700  "> Sunday 21 June </h1>
        <h2 className=" bg-red-600 w-30 rounded-2xl  "> old suisi </h2>
         <h3 className=" text-[#ffffff] text-3xl py-2">Rosalía</h3>
        <img className="-90 h-60   " src={bgg3} alt="" />
         <h4 className=" text-yellow-200 text-4xl py-5">  LATIN VIBES SHOW </h4>
       
      </div>
      <div
        className=" border-solid  border-[#F0A500] text-center w-80 h-130 flex items-center flex-col bg-[#0B0E14] border p-4 rounded-2xl 
                transition-all  hover:-translate-y-2 hover:scale-[1.02] hover:duration-500
                hover:shadow-[0_10px_30px_rgba(243,198,119,0.2)] 
                hover:border-gold-500 cursor-pointer"
      >
        <h1 className=" text-[#F0A500] text-3xl py-3 hover:text-red-700  "> Monday 22 June </h1>
        <h2 className=" bg-red-600 w-30 rounded-2xl  "> old suisi </h2>
         <h3 className=" text-[#ffffff] text-3xl py-2">LMORPHINE</h3>
        <img className="-90 h-60   " src={bgg4} alt="" />
         <h4 className=" text-yellow-200 text-4xl py-5">  morocco VIBES SHOW </h4>
       
      </div>
    </div>
  );
};
