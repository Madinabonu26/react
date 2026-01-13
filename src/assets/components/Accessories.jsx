import React from "react";

const Accessories = () => {
  return (
    <div className="bg-[#f2f2f2] p-8">

      
      <div className="bg-black rounded-[30px] flex items-center justify-between px-14 py-10 mb-14">
        <h2 className="text-white text-3xl font-semibold leading-snug">
          Аксессуары для <br /> Iphone 13 Pro Max
        </h2>

        <img
          src="/iPhone.png"
          alt="iphone"
          className="w-64"
        />
      </div>

      
      <p className="text-gray-500 text-lg mb-6 ml-[100px]">Чехлы</p>

      <div className="flex gap-10 ml-[200px]">

        <div className="bg-white rounded-[30px] w-[300px] h-[360px] flex flex-col items-center justify-center">
          <img src="/glass.png" className="h-56 mb-6" />
          <p className="text-lg">Стеклянные</p>
        </div>

        <div className="bg-white rounded-[30px] w-75 h-90 flex flex-col items-center justify-center">
          <img src="/silicon.png" className="h-56 mb-6" />
          <p className="text-lg">Силиконовые</p>
        </div>

        <div className="bg-white rounded-[30px] w-[300px] h-[360px] flex flex-col items-center justify-center">
          <img src="/leather.png" className="h-56 mb-6" />
          <p className="text-lg">Кожаные</p>
        </div>

      </div>

<p className="text-gray-500 text-lg mt-16 mb-6 ml-[100px]">Наушники</p>

<div className="flex gap-20 flex-wrap ml-[180px]">


  <div className="bg-white rounded-[30px] w-[280px] h-[340px] p-6">
    <img src="/ear1.png" className="mx-auto h-44 mb-6" />
    <p className="text-sm mb-2">Apple BYZ S852I</p>
    <p className="text-orange-500 font-semibold">2927$ </p>
  </div>


  <div className="bg-white rounded-[30px] w-[280px] h-[340px] p-6">
    <img src="/ear2.png" className="mx-auto h-44 mb-6" />
    <p className="text-sm mb-2">Apple EarPods</p>
    <p className="text-orange-500 font-semibold">2327$ </p>
  </div>


  <div className="bg-white rounded-[30px] w-[280px] h-[340px] p-6">
    <img src="/ear3.png" className="mx-auto h-44 mb-6" />
    <p className="text-sm mb-2">Apple EarPods</p>
    <p className="text-orange-500 font-semibold">2327$ </p>
  </div>

  <div className="bg-white rounded-[30px] w-[280px] h-[340px] p-6">
    <img src="/ear4.png" className="mx-auto h-44 mb-6" />
    <p className="text-sm mb-2">Apple BYZ S852I</p>
    <p className="text-orange-500 font-semibold">2927$ </p>
  </div>


  <div className="bg-white rounded-[30px] w-[280px] h-[340px] p-6">
    <img src="/ear5.png" className="mx-auto h-44 mb-6" />
    <p className="text-sm mb-2">Apple EarPods</p>
    <p className="text-orange-500 font-semibold">2327$ </p>
  </div>

 
  <div className="bg-white rounded-[30px] w-[280px] h-[340px] p-6">
    <img src="/ear6.png" className="mx-auto h-44 mb-6" />
    <p className="text-sm mb-2">Apple EarPods</p>
    <p className="text-orange-500 font-semibold">2327 $</p>
  </div>

    <div className="bg-white rounded-[30px] w-[280px] h-[340px] p-6">
    <img src="/ear7.png" className="mx-auto h-44 mb-6" />
    <p className="text-sm mb-2">Apple AirPods</p>
    <p className="text-orange-500 font-semibold">2327 $</p>
  </div>

    <div className="bg-white rounded-[30px] w-[280px] h-[340px] p-6">
    <img src="/ear8.png" className="mx-auto h-44 mb-6" />
    <p className="text-sm mb-2">GERLAX GH-04</p>
    <p className="text-orange-500 font-semibold">2327 $</p>
  </div>

    <div className="bg-white rounded-[30px] w-[280px] h-[340px] p-6">
    <img src="/ear9.png" className="mx-auto h-44 mb-6" />
    <p className="text-sm mb-2">BOROFONE BO4</p>
    <p className="text-orange-500 font-semibold">2327 $</p>
  </div>

</div>

    </div>
  );
};

export default Accessories;
