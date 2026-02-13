import { useState, useEffect } from 'react';

const Total = () => {
    const [price, setPrice] = useState(0);
    const [quantity, setQuantity] = useState(0);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        setTotal(price * quantity)
    }, [price, quantity])

    return (
        <>
            <input onChange={event => setPrice(Number(event.target.value))} value={price} />
            <input onChange={event => setQuantity(Number(event.target.value))} value={quantity} />
            <h2>{total}</h2>

        </>
    )
}

export default Total;