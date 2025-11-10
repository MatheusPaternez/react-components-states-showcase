export default function Counter1({ count, setCount }) {
    // Function to add one every click
    const AddOneTo1 = () => {
        setCount(count + 1)
    }
    return (
        <>
            {/* When button is clicked, setCount to + 1 */}
            <button onClick={AddOneTo1}>+</button>
            <p>{count}</p>
        </>
    )
}