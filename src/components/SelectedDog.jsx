import React from 'react'

const SelectedDog = ({ chooseDog, handleChangeDog, dogsArray }) => {
    return (
        <label>Порода:
            <select value={chooseDog} onChange={(e) => handleChangeDog(e)}>
                {dogsArray
                    .map((item, ind) =>
                        <option key={ind} value={item}>
                            {item}
                        </option>)}
            </select>
        </label>
    )
}

export default SelectedDog