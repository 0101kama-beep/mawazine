import bgg4 from "../image/bgg4.png"
export const Artiste = () => {
    return (
        <div >
            <h1 className=" text-[#E45826] text-5xl text-center   bg-[#0B0E14]   w-40   m-auto border-2 rounded-3xl py-4 hover:translate-y-2  hover:scale-[1,02] cursor-pointer  hover:shadow-[0_10px_30px_rgba(243,198,119,0.2)] ">Artiste</h1>
        <div className="text-amber-50 flex items-center  text-center justify-center  m-auto w-10/12 gap-10  py-15  border-solid    ">

            
               <div className="w-150 h-100 border-[#F0A500]  bg-[#0B0E14] border p-4 rounded-2xl " >
                <h1 className="text-6xl text-[#F0A500]"> LMORPHINE </h1> 
                <h2 className="text-4xl text-red-700 py-1  bg-amber-500 w-40 mt-3 rounded-3xl  text-center m-auto hover:translate-y-2  hover:scale-[1,02] cursor-pointer  ">  rap </h2>
                <img  className="flex justify-center items-center m-auto w-40  " src={bgg4}  />
                <h4 className="text-center py-4  ">A Moroccan artist known for trap and drill music with dark vibes and strong lyrics inspired by youth and street culture.</h4>
                </div> 
          
        </div>
        </div>
    );
}