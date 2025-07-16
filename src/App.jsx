import { useState, useEffect } from 'react'
import axios from 'axios'
import style from './App.module.scss'
import SelectedDog from './components/SelectedDog'
import DogsGallery from './components/DogsGallery'
import InputCounter from './components/InputCounter'

function App() {
  const [count, setCount] = useState(3)
  const [updateCount, setUpdateCount] = useState(0)
  const [inputValue, setInputValue] = useState(3)
  const [dogs, setDogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [dogsArray, setDogsArray] = useState([])
  const [chooseDog, setChooseDog] = useState('All breeds')

  useEffect(() => {
    axios
      .get(`https://dog.ceo/api/breeds/list/all`)
      .then(res => setDogsArray(['All breeds'].concat(Object.keys(res.data.message))))
  }, [])

  useEffect(() => {
    setLoading(true)
    const url = chooseDog === 'All breeds'
      ? `https://dog.ceo/api/breeds/image/random/${count}`
      : `https://dog.ceo/api/breed/${chooseDog}/images/random/${count}`
    axios
      .get(url)
      .then(res => {
        const result = Array.isArray(res.data.message)
          ? res.data.message
          : [res.data.message]
        setDogs(result)
      })
      .finally(() => setLoading(false))

  }, [count, chooseDog, updateCount])


  const handleUpdate = () => {
    setCount(inputValue)
    setUpdateCount(prev => prev + 1)
  }

  const handleChangeDog = (e) => {
    setChooseDog(e.target.value)
  }


  return (
    <div className={style.block}>
      <h3>Галерея собак</h3>
      <p>Картинки обновлены <b>{updateCount}раз(а)</b></p>
      <SelectedDog chooseDog={chooseDog} handleChangeDog={handleChangeDog} dogsArray={dogsArray} />

      <InputCounter count={count} setInputValue={setInputValue} handleUpdate={handleUpdate} />

      <DogsGallery loading={loading} dogs={dogs} />

    </div>
  )
}

export default App
