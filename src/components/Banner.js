import { HiArrowRight } from "react-icons/hi";
import { HiArrowLeft } from "react-icons/hi";


const Banner = () => {

    const data = [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YmxhY2slMjBmdXJuaXR1cmV8ZW58MHx8MHx8fDA%3D&w=1000&q=80",
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmxhY2slMjBmdXJuaXR1cmV8ZW58MHx8MHx8fDA%3D&w=1000&q=80",
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YmxhY2slMjBmdXJuaXR1cmV8ZW58MHx8MHx8fDA%3D&w=1000&q=80",

    ];







    return (
        <div className='w-full h-auto overflow-x-hidden'>
            <div className='w-screen h-[650px] relative'>
                <div className='w-[400vw] h-full flex'>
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


                    <div className="w-14  h-12 border-[1px] border-green-700 flex items-center justify-center hover:cursor-pointer hover:bg-gray-700
                     hover:text-white active:bg-gray-900 duration-300">
                        <HiArrowLeft />
                    </div>


                    <div className="w-14  h-12 border-[1px] border-green-700 flex items-center justify-center hover:cursor-pointer hover:bg-gray-700
                     hover:text-white active:bg-gray-900 duration-300">
                        <HiArrowRight />
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Banner