import React from 'react'

const Filter = ({filterData,Fildata,setFildata}) => {
    let Data = filterData;
    function filtdata(title){
     setFildata(title);
    }
  return (
    <div className="w-11/12 flex flex-wrap max-w-max space-x-4 mx-auto gap-y-4 py-4 justify-center">
      {
       Data.map((item)=>{
         return  (
            <button 
            className={`text-lg px-2 py-1 rounded-md font-medium text-white bg-black border-2 hover:bg-opacity-50 transition-all duration-200 ${Fildata ===item.title ? "bg-opacity-60 border-white":"bg-opacity-40 border-transparent"}`}

 onClick={()=>filtdata(item.title)}
            key={item.id}>{item.title}</button>
         )
         
       })
      }
    </div>
  )
}

export default Filter
