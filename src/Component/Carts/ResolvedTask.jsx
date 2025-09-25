import React from 'react';
import { GoCheck } from "react-icons/go";

const ResolvedTask = ({ completeDatum }) => {
    return (
        <>
            <div className='bg-cyan-100 p-4 rounded-xl mt-4'>
                <h2 className='text-[#001931] font-bold'>{completeDatum.title}</h2>
                <div className='flex items-center justify-between '>
                    <div className='flex items-center gap-1 text-[#54CF68]'>
                        <GoCheck />
                        <p> Complete</p>
                    </div>
                    <p>Click to remove</p>
                </div>
            </div>
        </>
    );
};

export default ResolvedTask;