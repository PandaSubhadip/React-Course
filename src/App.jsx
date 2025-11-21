import { useState } from 'react'
  
import './App.css'
import Filter from './Components/Filter'
import Cards from './Components/Cards'
import Nav from './Components/Nav'
import {filterData, apiUrl} from './Components/Data'
import { useEffect } from 'react'

function App() {
  const [Data, setData] = useState([]);
  const [Fildata,setFildata] = useState([]);
  console.log(Fildata);
  async function Datafetch() {
    try {
   let res = await fetch(apiUrl);
   let result = await res.json();

    setData(result.data);
   
    } catch (error) {
      console.log(`new error is there ${error}`);

    }
  }
   useEffect(()=>{
     Datafetch();
   },[])
  return (
    <>
  <div className="min-h-screen flex-col flex bg-bgDark2">
   
     <Nav/>
    
    <div className="bg-bgDark2">
    <div>
      <Filter filterData={filterData} Fildata ={Fildata}
        setFildata = {setFildata}
      />
      </div>
    </div>
     <div >
    <div className="w-11/12 max-w-[1200px] min-h-[50vh] mx-auto flex flex-wrap justify-center items-center ">
 
      <Cards Data={Data} Fildata={Fildata} setFildata={setFildata} />
    </div>
    </div>
    </div>
    </>
  )
}

export default App
