
import { Suspense, useState } from 'react';
import './App.css'
import Banner from './Component/Banner/Banner'
import Carts from './Component/Carts/Carts'
import Navbar from './Component/Navbar/Navbar'
import { ToastContainer } from 'react-toastify';
import Footer from './Component/Footer/Footer';

const fetchAllData = async () => {
  const result = await fetch("/LocalData.json");
  return result.json();
};
const fetchPromise = fetchAllData();
function App() {


  const [selectedData, setSelectedData] = useState([]);
  const [completeData, setCompleteData] = useState([]);
  const [allTickets, setAllTickets] = useState([]);
  console.log(allTickets)
  return (
    <>

      <div className='bg-white'>
        <Navbar></Navbar>
      </div>

      <Banner selectedData={selectedData} completeData={completeData}></Banner>


      <div className='w-12/13 mx-auto grid md:grid-cols-3 gap-5 md:my-20'>
        <Carts selectedData={selectedData} setSelectedData={setSelectedData} completeData={completeData} setCompleteData={setCompleteData}
          allTickets={allTickets} setAllTickets={setAllTickets} fetchPromise={fetchPromise} ></Carts>
      </div>

      <div className='bg-black'>
        <Footer></Footer>
      </div>

      <ToastContainer />
    </>
  )
}

export default App
