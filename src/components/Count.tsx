import { useState, useEffect } from 'react';

const Count = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log(count)
    }, [count])

    return (
        <>
            <h2>Count is: {count}</h2>
            <button onClick={() => setCount(count + 1)}>+1</button>
        </>
    )
}

export default Count;