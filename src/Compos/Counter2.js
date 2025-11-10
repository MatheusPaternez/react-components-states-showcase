export default function Counter2({ count, setCount }) {
    // Function to add one every click
    const AddOneTo2 = () => {
        setCount(count + 1)
    }

    return(
        <>
        {/* When button is clicked, setCount add one for the counter */}
        <button onClick={AddOneTo2}>+</button>
        <p>{count}</p>
        </>
    )
}