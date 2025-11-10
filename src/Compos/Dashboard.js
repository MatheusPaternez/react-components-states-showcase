import { useState } from "react";
import Counter1 from "./Counter1";
import Counter2 from "./Counter2";

export default function Dashboard() {
    const [count1, setCount1] = useState(0);
    const [count2, setCount2] = useState(0);

    const total = count1 + count2;

    return(
        <div>
            <Counter1 count={count1} setCount={setCount1}/>
            <Counter2 count={count2} setCount={setCount2}/>
            <p>Total Count: {total}</p>
        </div>
    )
}
