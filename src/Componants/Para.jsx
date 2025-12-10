import { useState } from "react";

const Para = () => {
    const aboutpr=[
        {tittle:"T-Shirts", detailspr:"A T-shirt is a casual, collarless pullover garment with short sleeves and a round neckline, named for its shape"},
        {tittle:"Shirts", detailspr:" long- or short-sleeved garment for the upper part of the body, usually lightweight and having a collar and a front opening."},
        {tittle:"Trousers", detailspr:" legwear that can range from casual to formal, and are made from various materials like cotton, denim, wool, and linen"},
        {tittle:"hoodies", detailspr:"The most common 'pullover' style hoodies often include a single large kangaroo pocket or muff on the lower front "}
    ];

  return (
    <>
    <div className="text-center font-bold text-5xl">
        <h1>About My Product</h1>
    </div>
    <div className="bg-gray-50 shadow-lg rounded-xl overflow-hidden flex justify-around space-x-8  p-3 mt-3 ">
        
        {aboutpr.map((about,id)=>(

     
        <div className="h-80 w-120 " key={id}>

            <h2 className="text-lg font-semibold text-gray-800 p-2">{about.tittle}</h2>

            <p className="text-gray-500 text-sm mt-1 p-1">{about.detailspr}</p>

            <button className="mt-4 w-full bg-blue-500 text-white py-2 rounded-lg
            hover:bg-red-700 transition p-1">explore</button>
        </div>
           ))}
    </div>
    </>
  )
}
export default Para