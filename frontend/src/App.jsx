import React, { use } from 'react'
import './App.css';
import axios from 'axios';
import { useState, useEffect } from 'react';

const App = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(false)
  const [load, setLoad] = useState(false);


  const fetchData = async () => {
    try {
      setError(false)
      setLoad(true)
      const response = await axios.get('/api/home');
      console.log(response.data)
      setData(response.data)

      setLoad(false);

    } catch (error) {
      setLoad(false)
      setError(true)
      console.log("Something Went wrong", error)
    }
  }


  useEffect(() => {
    fetchData();
  }, [])


  if (error) {
    return <h1>"SOMETHING WENT WRONG";</h1>
  }

  return (
    <div>
      <h1>API Handling</h1>
      <h2>{load ? "Data Loading..." : `The length of data is :${data.length}`}</h2>



    </div>
  )
}

export default App