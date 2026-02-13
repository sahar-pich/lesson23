import { useEffect } from 'react';

type ChildProp = {
    userId: number
}

const Child = ({ userId }: ChildProp) => {

    useEffect(() => {
        console.log(`User changed to: ${userId}`)
    }, [userId])


    return (
        <>
        </>
    )
}

export default Child;