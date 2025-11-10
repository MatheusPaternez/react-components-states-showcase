import { useState } from "react";
import Counter1 from "./Counter1";
import Counter2 from "./Counter2";

export default function Dashboard() {
    // Define the useStates here for manage the counters
    const [count1, setCount1] = useState(0);
    const [count2, setCount2] = useState(0);

    // Define the total of both counters
    const total = count1 + count2;

    // Function to set the counter to zero, with setCount function (function who change count value)
    const resetCounters = () => {
        setCount1(0);
        setCount2(0);
    }

    return(
        <div>
            {/* Call the component and send props as count and setCount, now they can receive
            and manage the counter on their own components */}
            <Counter1 count={count1} setCount={setCount1}/>
            <Counter2 count={count2} setCount={setCount2}/>
            <p>Total Count: {total}</p>
            <button onClick={resetCounters}>Reset Counters</button>
        </div>
    )
}
