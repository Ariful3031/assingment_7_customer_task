
import { Suspense, use, useState } from 'react';
import './App.css'
import Banner from './Component/Banner/Banner'
import Carts from './Component/Carts/Carts'
import Navbar from './Component/Navbar/Navbar'
import { ToastContainer } from 'react-toastify';
import Footer from './Component/footer/Footer';

const fetchAllData = async () => {
  const result = await fetch("/LocalData.json");
  return result.json();
};
const fetchPromise = fetchAllData();
function App() {
  const allData = use(fetchPromise);

  const [selectedData, setSelectedData] = useState([]);
  const [completeData, setCompleteData] = useState([])
  return (
    <>

      <div className='bg-white'>
        <Navbar></Navbar>
      </div>

      <Banner selectedData={selectedData} completeData={completeData}></Banner>


      <div className='w-12/13 mx-auto grid md:grid-cols-3 gap-5 my-10 md:my-20'>
        <Suspense fallback={<h1>loading...</h1>}>
          <Carts allData={allData} selectedData={selectedData} setSelectedData={setSelectedData} completeData={completeData} setCompleteData={setCompleteData}  ></Carts>
        </Suspense>
      </div>

      <div className='bg-black'>
        <Footer></Footer>
      </div>

      <ToastContainer />
    </>
  )
}

export default App
