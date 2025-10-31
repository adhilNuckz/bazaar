import { HiArrowRight } from "react-icons/hi";

import { useState } from "react";
import { HiArrowLeft } from "react-icons/hi";


const Banner = () => {

    const  [currentSlide, setCurrentSlide] = useState(0);




    const data = [
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1099",
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmxhY2slMjBmdXJuaXR1cmV8ZW58MHx8MHx8fDA%3D&w=1000&q=80",
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880",

    ];



    const  prevSlide = () => {
        setCurrentSlide(currentSlide === 0 ? 2 : (prev) => prev -1 )
    }

    
    const  nextSlide = () => {
        setCurrentSlide(currentSlide === 2 ? 0 : (prev) => prev + 1 )
    }

    console.log(currentSlide);
    



    return (
        <div className='w-full h-auto overflow-x-hidden'>
            <div className='w-screen h-[650px] relative'>
                <div style={{transform: `translateX(-${currentSlide * 100}vw)` }} 
                className='w-[400vw] h-full flex transition-transform duration-1000 '>
                    <img
                        className='w-screen  h-full object-cover'
                        src={data[0]} alt="banner"
                        loading='priority' />

                    <img
                        className='w-screen  h-full object-cover'
                        src={data[1]} alt="banner"
                    />

                    <img
                        className='w-screen  h-full object-cover'
                        src={data[2]} alt="banner"
                    />


                </div>

                <div className="absolute  w-fit left-0 right-0 mx-auto flex gap-8 bottom-44">


                    <div onClick={prevSlide} className="w-14  h-12 border-[1px] border-gray-700 flex items-center justify-center hover:cursor-pointer hover:bg-gray-700
                     hover:text-white active:bg-gray-900 duration-300">
                        <HiArrowLeft />
                    </div>


                    <div onClick={nextSlide} className="w-14  h-12 border-[1px] border-gray-700 flex items-center justify-center hover:cursor-pointer hover:bg-gray-700
                     hover:text-white active:bg-gray-900 duration-300">
                        <HiArrowRight />
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Banner