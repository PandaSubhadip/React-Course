
import Card from './Card';
const Cards = ({Data,Fildata,setFildata}) => {
 let arr = [];

 
   if (Fildata === "All") {
    Object.values(Data).forEach((elem) => {
      elem.forEach((item) => {
        arr.push(item);
      });
    });
  } else if (Data[Fildata]) {
    arr = Data[Fildata];
  } else {
    Object.values(Data).forEach((elem) => {
      elem.forEach((item) => {
        arr.push(item);
      });
    });
  }



  return (
    <>
     <div className="">
        <Card arr ={arr}       />
     </div>
     
    </>
  )
}

export default Cards
