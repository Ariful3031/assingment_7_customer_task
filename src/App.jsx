
import { Suspense, use, useState } from 'react';
import './App.css'
import Banner from './Component/Banner/Banner'
import Carts from './Component/Carts/Carts'
import Navbar from './Component/Navbar/Navbar'
import { ToastContainer } from 'react-toastify';



const fetchAllData = async () => {
  const result = await fetch("/LocalData.json");
  return result.json();
};
const fetchPromise = fetchAllData();






function App() {
  const allData = use(fetchPromise);

  const [selectedData, setSelectedData] = useState([]);

  const [completeData, setCompleteData] = useState([])
  console.log(completeData);



  return (
    <>
      {/* Navbar section */}
      <div className='bg-white'>
        <Navbar></Navbar>
      </div>
      {/* boxcount section */}
      <Banner selectedData={selectedData} completeData={completeData}></Banner>
      {/* cart section starts */}
      <div className='w-12/13 mx-auto grid md:grid-cols-3 gap-5 mt-20'>
        <Suspense fallback={<h1>loading...</h1>}>
          <Carts allData={allData} selectedData={selectedData} setSelectedData={setSelectedData} completeData={completeData} setCompleteData={setCompleteData}></Carts>
        </Suspense>
      </div>



      <ToastContainer />
    </>
  )
}

export default App
