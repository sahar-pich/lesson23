import { useState, useEffect } from 'react';

type PhotoProp = {
    albumId: number
}

type Photo = {
    id: number,
    title: string,
    url: string,
    thumbnailUrl: string
}

const Photos = ({ albumId }: PhotoProp) => {
    const [photos, setPhotos] = useState<Photo[]>([])

    const fetchPhotos = async () => {
        try {
            const response = await fetch(`https://jsonplaceholder.typicode.com/albums/${albumId}/photos`);
            const data = await response.json();
            setPhotos(data)
        }
        catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        fetchPhotos()
    }, [])

    return (
        <>
            <div className="albums">
                {photos.map(photo =>
                    <div key={photo.id} className="photos">
                        <p>{photo.title}</p>
                        <a href={photo.url}><img src={photo.thumbnailUrl} /></a>
                    </div>
                )}
            </div>
        </>
    )
}

export default Photos;