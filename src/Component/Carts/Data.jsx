import React from 'react';
import EllipseImg from '../../assets/Ellipse 22.png'
import VictorImg from '../../assets/Vector.png'

const Data = ({ data, handleClick }) => {

    // console.log(data)
    return (
        <>
            <div onClick={() => handleClick(data)} className='bg-white p-4 rounded-lg'>
                <div className='flex items-center justify-between '>
                    <h2 className='text-[#001931] text-lg font-medium'>{data.title}</h2>
                    <div className='flex items-center gap-1 px-2 py-1 bg-green-200 text-green-500 rounded-lg '>
                        <img className='w-3 h-3' src={EllipseImg} />
                        <h2 className='font-medium leading-6 '>{data.status}</h2>
                    </div>

                </div>
                <p className='text-[#627382]'>{data.description}</p>
                <div className='flex justify-between items-center mt-4'>
                    <div className='flex gap-2'>
                        <p className='text-sm text-[#627382] font-medium'>#{data.id}</p>
                        <p className='text-sm text-[#F83044] font-medium'>{data.priority}</p>
                    </div>
                    <div className='flex gap-2'>
                        <p className='text-sm text-[#627382] font-medium'>{data.customer}</p>
                        <img src={VictorImg} alt="" />
                        <p className='text-sm text-[#627382] font-medium'>{data.createdAt}</p>
                    </div>
                </div>
            </div >



        </>
    );
};

export default Data;


