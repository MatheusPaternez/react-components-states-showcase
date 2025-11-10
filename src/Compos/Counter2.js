import { useState } from "react";

export default function Counter2() {
    let [count2, setCount2] = useState(0);

    const AddOneTo2 = () => {
        setCount2(count2 + 1)
    }
}