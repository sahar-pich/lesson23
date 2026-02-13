import { useEffect } from 'react';

const Mount = () => {


    useEffect(() => {
        console.log('Component mounted')
    }, [])

    return (
        <>
            <h1>Hello</h1>
        </>
    )
}

export default Mount;