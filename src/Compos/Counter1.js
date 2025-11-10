import { useState } from "react";

export default function Counter1({ count, setCount }) {
    const AddOneTo1 = () => {
        setCount(count + 1)
    }
    return (
        <>
            <button onClick={AddOneTo1}>+</button>
            <p>{count}</p>
        </>
    )
}