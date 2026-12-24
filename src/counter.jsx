import {useState,useEffect, useContext, useRef} from 'react';
import { dataContext } from './home';

function Counter() {
  const [count, setCount] = useState(0);  

    let refCount = useRef(0);

    const data = useContext(dataContext);


  function incr(){
    // setCount((prevCount) => prevCount + 1); // update value
    setCount(count+1);
    refCount.current ++;

  }
  useEffect(()=>{
    //console.log(count);
    console.log(refCount);
  },[count]);

  function dec(){
     setCount(count -1);
  }
  return (
  <>
 <h2>{data}</h2>
  <h2 className='m-5'>Count: {count}</h2>
  <button className='mx-5 btn btn-primary' onClick={incr}>up</button>
  <button className='mx-5 btn btn-danger' onClick={dec}>Down</button>
  </>
  );
}

export default Counter;
