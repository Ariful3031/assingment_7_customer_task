
import Data from './Data';
import TaskStatus from './TaskStatus';
import { toast } from 'react-toastify';
import ResolvedTask from './ResolvedTask';
import { Suspense, use, useEffect } from 'react';


const Carts = ({ selectedData, setSelectedData, completeData, setCompleteData, fetchPromise, allTickets, setAllTickets }) => {

    const allData = use(fetchPromise);
    useEffect(() => {
        setAllTickets(allData)
    }, []);

    // setAllTickets(allData);
    // console.log(allTickets)

    const handleComplete = (completeClickData) => {
        toast.success('Resolved!')

        setCompleteData([...completeData, completeClickData])

        removeCompleteData(completeClickData);
        handleAllTickets(completeClickData);


    }
    const removeCompleteData = (completeClickData) => {
        const filterData = selectedData.filter(elem => elem.id !== completeClickData.id)
        setSelectedData(filterData);

    }


    const handleAllTickets = (completeClickData) => {
        const removeAllData = allTickets.filter(tickets => tickets.id !== completeClickData.id)
        setAllTickets(removeAllData);
        // setAllTickets(removeAllData)
    }



    const handleClick = (clickData) => {
        clickData.status = "in-progress";
        setSelectedData([...selectedData, clickData]);
        toast.success('In progress !')
        // console.log(clickData)
    }
    console.log(selectedData)
    return (
        <>
            <div className='md:col-span-2'>
                <h2 className='mb-4 text-2xl font-semibold text-[#34485A]'>Customer Tickets </h2>
                <div className='grid md:grid-cols-2 gap-5'>
                    {
                        allTickets.map(data => <Data key={data.id} data={data} handleClick={handleClick} setAllTickets={setAllTickets} allTickets={allTickets} ></Data>)
                    }
                </div>

            </div>
            {/* task Status section */}


            <div className='parent-div'>
                <div className='bg-white px-6 py-4 rounded-xl'>
                    <h1 className='text-[24px] font-semibold text-[#34485A] mb-4'>Task Status</h1>
                    {
                        selectedData.length === 0 ? <h1 className='text-[#627382]'>Select a ticket to add to Task Status</h1> :
                            <div>
                                {
                                    selectedData.map(selectedDatum => <TaskStatus key={selectedDatum.id} selectedDatum={selectedDatum} handleComplete={handleComplete}></TaskStatus>)
                                }
                            </div>
                    }

                </div>

                {/* Resolved status */}

                <div className='bg-white px-6 py-4 rounded-xl mt-7'>
                    <h1 className='text-[24px] font-semibold text-[#34485A] mb-4'>Resolved Task</h1>
                    {
                        completeData.length === 0 ? <h1 className='text-[#627382]'>No resolved tasks yet.</h1> :
                            <div>
                                {
                                    completeData.map(completeDatum => <ResolvedTask key={completeDatum.id} completeDatum={completeDatum}></ResolvedTask>)
                                }
                            </div>
                    }
                </div>

            </div>

        </>
    );
};

export default Carts;