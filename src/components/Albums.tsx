import { useState, useEffect } from 'react'
import Photos from './Photos.tsx'

type Album = {
    userId: number,
    id: number,
    title: string
}

const Albums = () => {
    const [albums, setAlbums] = useState<Album[]>([])

    const fetchAlbums = async () => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/albums')
            const albumsJson = await response.json()
            setAlbums(albumsJson)
        }
        catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        fetchAlbums()
    }, [])

    return (
        <>
            {albums.map((album, index) =>
                <div key={index} className="album">
                    <h1>{album.title}</h1>
                    <div className="albums">
                        <Photos albumId={album.id} />
                    </div>
                </div>
            )}
        </>
    )
}


export default Albums