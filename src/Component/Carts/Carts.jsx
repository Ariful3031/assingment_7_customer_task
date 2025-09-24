import React from 'react';

import Data from './Data';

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
            <div className='h-24 border-2 border-red-500'></div>



        </>
    );
};

export default Carts;