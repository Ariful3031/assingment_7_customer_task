import React from 'react';
import img from '../../assets/vector1.png'

const Banner = ({ selectedData, completeData }) => {
    return (
        <>
            <div className='w-12/13 mx-auto grid md:grid-cols-2 mt-20 gap-5'>
                <div className={`flex flex-col items-center justify-center bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white h-[150px] md:h-[250px] rounded-lg relative`}>

                    <img className='w-[150px] h-[150px] md:w-[250px] md:h-[250px] absolute top-0 left-0' src={img} alt="" />
                    <img className='w-[150px] h-[150px] md:w-[250px] md:h-[250px] absolute top-0  right-0 scale-x-[-1]' src={img} alt="" />

                    <h2 className='text-6 '>In-Progress</h2>
                    <p className='text-[60px] font-bold'>{selectedData.length}</p>
                </div>
                <div className='flex flex-col items-center justify-center text-6 bg-gradient-to-r from-[#54CF68] to-[#00827A] text-white h-[150px] md:h-[250px] rounded-lg relative'>
                    <img className='w-[150px] h-[150px] md:w-[250px] md:h-[250px] absolute top-0 left-0' src={img} alt="" />
                    <img className='w-[150px] h-[150px] md:w-[250px] md:h-[250px]  absolute top-0  right-0 scale-x-[-1]' src={img} alt="" />
                    <h2>Resolved</h2>
                    <p className='text-[60px] font-bold'>{completeData.length}</p>
                </div>
            </div>
        </>
    );
};

export default Banner;