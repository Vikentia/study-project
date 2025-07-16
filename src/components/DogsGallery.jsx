import React from 'react'

const DogsGallery = ({ loading, dogs }) => {
    if (loading) return <h4>Загрузка...</h4>
    return (
        <div>
            {
                dogs.map((dog, ind) =>
                    <img key={ind} src={dog} />
                )
            }
        </div>
    )
}

export default DogsGallery