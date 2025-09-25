import React from 'react';

import { GoCheck } from "react-icons/go";

const TaskStatus = ({ selectedDatum }) => {
    console.log(selectedDatum);
    return (
        <>
            <div className='bg-[#B9F8CF70] p-4 rounded-xl mt-4'>
                <h2 className='text-[#001931] font-semibold'>{selectedDatum.title}</h2>
                <button className='text-center text-white bg-[#54CF68] w-full py-1.5 mt-1 rounded-2xl'>Complete</button>
            </div>
            {/* <div className='bg-white px-6 py-4 rounded-xl mt-7'>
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



                    </div>
                </div> */}
        </>
    );
};

export default TaskStatus;