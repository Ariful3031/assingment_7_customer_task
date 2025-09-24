import React from 'react';
import Data from './Data';
import { GoCheck } from "react-icons/go";

const Carts = ({ allData }) => {
    // console.log(allData)
    return (
        <>
            <div className='md:col-span-2'>
                <h2 className='mb-4 text-2xl font-semibold text-[#34485A]'>Customer Tickets </h2>
                <div className='grid md:grid-cols-2 gap-5'>
                    {
                        allData.map(data => <Data key={data.id} data={data}></Data>)
                    }
                </div>

            </div>
            <div className='parent-div'>
                <div className='bg-white px-6 py-4 rounded-xl'>
                    <h1 className='text-[24px] font-semibold text-[#34485A] mb-4'>Task Status</h1>
                    <div>

                        <div className='bg-[#B9F8CF70] p-4 rounded-xl mt-4'>
                            <h2 className='text-[#001931] font-semibold'>Payment Failed - Card Declined</h2>
                            <button className='text-center text-white bg-[#54CF68] w-full py-1.5 mt-1 rounded-2xl'>Complete</button>
                        </div>

                        <div className='bg-[#B9F8CF70] p-4 rounded-xl mt-4'>
                            <h2 className='text-[#001931] font-semibold'>Payment Failed - Card Declined</h2>
                            <button className='text-center text-white bg-[#54CF68] w-full py-1.5 mt-1 rounded-2xl'>Complete</button>
                        </div>

                    </div>
                </div>
                <div className='bg-white px-6 py-4 rounded-xl mt-7'>
                    <h1 className='text-[24px] font-semibold text-[#34485A] mb-4'>Resolved Task</h1>
                    <div>

                        <div className='bg-cyan-100 p-4 rounded-xl mt-4'>
                            <h2 className='text-[#001931] font-bold'>Payment Failed - Card Declined</h2>
                            <div className='flex items-center justify-between '>
                                <div className='flex items-center gap-1 text-[#54CF68]'>
                                    <GoCheck />
                                    <p> Complete</p>
                                </div>
                                <p>Click to remove</p>
                            </div>
                        </div>

                        <div className='bg-cyan-100 p-4 rounded-xl mt-4'>
                            <h2 className='text-[#001931] font-bold'>Payment Failed - Card Declined</h2>
                            <div className='flex items-center justify-between '>
                                <div className='flex items-center gap-1 text-[#54CF68]'>
                                    <GoCheck />
                                    <p> Complete</p>
                                </div>
                                <p>Click to remove</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>



        </>
    );
};

export default Carts;