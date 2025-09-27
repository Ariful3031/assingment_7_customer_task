import React from 'react';
import EllipseImg from '../../assets/Ellipse 22.png'
import VictorImg from '../../assets/Vector.png'
import { TbPercentage100 } from "react-icons/tb";

const Data = ({ data, handleClick }) => {
    // setAllTickets([...allTickets, data]);
    // console.log(allTickets)
    return (
        <>
            <div onClick={() => handleClick(data)} className='bg-white p-4 rounded-lg'>
                <div className='flex items-center justify-between '>
                    <h2 className='text-[#001931] text-lg font-medium'>{data.title}</h2>
                    <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${data.status === "open" ? "bg-[#B9F8CF] text-[#0B5E06]" : "bg-[#F8F3B9] text-[#FEBB0C]"}`}>
                        <TbPercentage100 />
                        <h2 className={`font-medium leading-6 ${data.status === "open" ? "text-[#02A53B]" : "text-[#9C7700]"}`}>{data.status}</h2>

                    </div>

                </div>
                <p className='text-[#627382]'>{data.description}</p>
                <div className='flex justify-between items-center mt-4'>
                    <div className='flex gap-2'>
                        <p className={`text-sm text-[#627382] font-medium`}>#{data.id}</p>
                        <p className={`text-sm text-[#627382] font-medium ${data.priority === "high" ? "text-red-500" : data.priority === "medium" ? "text-yellow-500" : "text-green-500"}`}>{data.priority}</p>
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


