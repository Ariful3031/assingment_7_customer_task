import React from 'react';
import Data from './Data';
import TaskStatus from './TaskStatus';
import { toast } from 'react-toastify';


const Carts = ({ allData, selectedData, setSelectedData }) => {


    const handleClick = (clickData) => {
        setSelectedData([...selectedData, clickData]);
        toast("in progrees your data")
        // console.log(clickData)
    }

    console.log(selectedData)
    return (
        <>
            <div className='md:col-span-2'>
                <h2 className='mb-4 text-2xl font-semibold text-[#34485A]'>Customer Tickets </h2>
                <div className='grid md:grid-cols-2 gap-5'>
                    {
                        allData.map(data => <Data key={data.id} data={data} handleClick={handleClick}></Data>)
                    }
                </div>

            </div>
            {/* task Status section */}

            <div className='parent-div'>
                <div className='bg-white px-6 py-4 rounded-xl'>
                    <h1 className='text-[24px] font-semibold text-[#34485A] mb-4'>Task Status</h1>
                    <div>
                        {
                            selectedData.map(selectedDatum => <TaskStatus key={selectedDatum.id} selectedDatum={selectedDatum}></TaskStatus>)
                        }
                    </div>
                </div>


            </div>







        </>
    );
};

export default Carts;