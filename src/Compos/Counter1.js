import { useState } from "react";

export default  function Counter1(){
    let [count1,setCount1] = useState(0);

    const AddOneTo1 = ()=>{
        setCount1(count1+1)
    }
}