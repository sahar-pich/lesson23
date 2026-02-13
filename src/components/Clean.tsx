import { useState, useEffect } from 'react';

const Clean = () => {
    const [size, setSize] = useState(window.innerWidth)

    useEffect(() => {
        const handleResize = () => {
            setSize(window.innerWidth)
        }

        window.addEventListener('resize', handleResize)
        return () => {
            window.removeEventListener('resize', handleResize)
        }
    }, [])

    return (
        <>
            <h1>Window Size: {size}</h1>
        </>
    )
}

export default Clean;