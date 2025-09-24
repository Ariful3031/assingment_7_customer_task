
import { Suspense, use } from 'react';
import './App.css'
import Banner from './Component/Banner/Banner'
import Carts from './Component/Carts/Carts'
import Navbar from './Component/Navbar/Navbar'



const fetchAllData = async () => {
  const result = await fetch("/LocalData.json");
  return result.json();
};
const fetchPromise = fetchAllData();




function App() {

  const allData = use(fetchPromise);
  // console.log(useFetchAllData);


  return (
    <>
      {/* Navbar section */}
      <div className='bg-white'>
        <Navbar></Navbar>
      </div>
      {/* boxcount section */}
      <Banner></Banner>
      {/* cart section starts */}
      <div className='w-12/13 mx-auto grid md:grid-cols-3 gap-5 mt-20'>
        <Suspense fallback={<h1>loading...</h1>}>
          <Carts allData={allData}></Carts>
        </Suspense>
      </div>




    </>
  )
}

export default App
