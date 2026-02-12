import { useState, useEffect } from 'react'

type PhotosProp = {
    albumId: number
}

type Photos = {
    albumId: number,
    id: number,
    title: string,
    url: string,
    thumbnailUrl: string
}

const Photos = ({ albumId }: PhotosProp) => {
    const [photos, setPhotos] = useState<Photos[]>([])

    const fetchPhotos = async () => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/photos/?albumId=' + albumId)
            const photosJson = await response.json()
            setPhotos(photosJson)
        }
        catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        fetchPhotos()
    })

    return (
        <>
            {photos.map((photo) =>
                <div key={photo.id} className="photos">
                    <p>{photo.title}</p>
                    <img src={photo.url} />
                </div>
            )}
        </>
    )
}

export default Photos