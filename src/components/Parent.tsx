import { useState } from 'react';
import Child from './Child'

const Parent = () => {
    const [userId, setUserId] = useState<number>(0)

    return (
        <>
            <input onChange={event => setUserId(Number(event.target.value))} value={userId} />
            <Child userId={userId} />
        </>
    )
}

export default Parent;