import React from 'react';



const TaskStatus = ({ selectedDatum, handleComplete }) => {
    // console.log(selectedDatum);
    return (
        <>
            <div className='bg-[#B9F8CF70] p-4 rounded-xl mt-4'>
                <h2 className='text-[#001931] font-semibold mb-2'>{selectedDatum.title}</h2>
                <button onClick={() => handleComplete(selectedDatum)} className='text-center text-white bg-[#54CF68] w-full py-1.5 mt-1 rounded-2xl'>Complete</button>
            </div>
        </>
    );
};

export default TaskStatus;