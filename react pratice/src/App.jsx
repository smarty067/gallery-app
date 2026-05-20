import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/card'
const App = () => {

  const [userData, setUserData] = useState([]);

  const[index, setindex] = useState(1);

  

  const getdata = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`);
    setUserData(response.data)
    
  }

  useEffect(function(){
    getdata()

  },[index])
  let printuserdata = <h3 className='text-gray-400 font-semibold text-white justify-center align-center text-1*2  absolute top-1/2 left-1/2 translate-x-1/2 translate-y-1/2'>LOADING....</h3>

  if(userData.length>0){
    printuserdata = userData.map(function(elem,idx){

      return <div key={idx}>
        <Card elem = {elem} />

       
       </div>
    })
  }


  return (
    <div className='bg-black h-screen m-5 overflow-auto  text-white'>
     
      <div className='flex flex-wrap gap-4 p-4 '>
          {printuserdata}

        </div>
        <div className='flex justify-center items-center p-4'>
          <button 
          style={{ opacity: index == 1 ? 0.5 :1 }}
          className='bg-amber-500 p-5 m-5 text-sm cursor-pointer active:scale-95 text-black font-semibold'
          onClick={() => {
            if (index > 1) {
              setindex(index - 1)
              setUserData([])
            }
          }}
          >
            prev
            </button>
            <h4>page {index}</h4>
          <button className='bg-amber-500 p-5 m-5 text-sm cursor-pointer active:scale-95 text-black font-semibold'
          onClick={()=>{
           
            setindex(index+1)
            setUserData([])

          }}
          
          
          >
            next
           </button>
            
            
             
        </div>
    </div>
  )
}

export default App;

