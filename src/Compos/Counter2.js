import { useState } from "react";

export default function Counter2({ count, setCount }) {
    const AddOneTo2 = () => {
        setCount(count + 1)
    }

    return(
        <>
        <button onClick={AddOneTo2}>+</button>
        <p>{count}</p>
        </>
    )
}