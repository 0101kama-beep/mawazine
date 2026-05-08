export const Passeport = () => {
  return (
    <div>
      <div className="text-amber-50     m-auto w-9/12 gap-10  h-70  border-solid  bg-[#0B0E14] border rounded-2xl mt-7    ">
        <h1 className=" flex mt-3  text-4xl text-center  justify-center text-[#F0A500] hover:translate-y-2 cursor-pointer hover:scale-[1,05] hover:shadow-[opx-10px-20px]  duration-500">
          {" "}
          achraf kamal{" "}
        </h1>
        <div className=" flex justify-between items-center w-9/12  m-auto ">
          <div className="text-center flex justify-center">
            <h2 className=" text-2xl text-[#f0a900] mt-5 ">Full Name </h2>
            <p className=" text-2xl text-[#f5f5f5] mt-5 ml-2">visiteur</p>
          </div>
          <div className="text-center flex justify-center">
            <h2 className=" text-2xl text-[#f0a900] mt-5 ">Nationality : </h2>
            <p className=" text-2xl text-[#f5f5f5] mt-5 ml-2"> visiteur</p>
          </div>
        </div>
        <p className=" text-amber-100 mt-6 text-center m-auto flex  items-center w-5/12">
          Thank you so much for purchasing your ticket 🎟️ We’re excited to
          welcome you to Mawazine and hope you have an amazing experience with
          us. If you need any assistance or additional information, feel free to
          reach out 💛
        </p>
      </div>
    </div>
  );
};
