import { useState, useEffect } from 'react';
import Photos from './Photos'

type Album = {
    id: number,
    title: string
}

const Albums = () => {
    const [albums, setAlbums] = useState<Album[]>([])

    const fetchAlbums = async () => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/albums')
            const data = await response.json()
            setAlbums(data);
        }
        catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        fetchAlbums()
    }, [])

    return (
        <>
            {albums.map(album =>
                <div key={album.id} id="album">
                    <h2>Album Title: {album.title}</h2>
                    <Photos albumId={album.id} />
                </div>
            )}
        </>
    )
}


export default Albums;