import React, { useState, useEffect } from 'react'
import axios from 'axios'
import ImageCard from './Card'

const App = () => {
  const [data, setData] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [index, setIndex] = useState(1)

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
        setData(response.data)
      } catch (error) {
        console.error(error)
        setError(error)
      } finally {
        setLoading(false)
      }
    }

    getData()
  }, [index])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error.message}</p>

  return (
    <div>
      <h1>Images from Picsum</h1>
      
      {data.map(item => (
        <ImageCard 
          key={item.id} 
          {...item}
        />
      ))}

      <div>
        <button 
          onClick={() => setIndex(index - 1)}
          disabled={index === 1}
        >
          Prev
        </button>

        <button 
          onClick={() => setIndex(index + 1)}
          disabled={data.length < 10}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App