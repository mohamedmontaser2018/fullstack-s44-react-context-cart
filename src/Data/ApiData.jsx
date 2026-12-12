import { createContext, useEffect, useState } from 'react'
import axios from 'axios'

// 1) create the context (a "box" any component can read from)
const apiValue = createContext()

// 2) a provider component that loads the data ONCE and shares it with all its children
function ApiData({ children }) {
  const [text, setText] = useState([])

  useEffect(() => {
    axios.get('https://dummyjson.com/products?limit=0')
      .then((mohamed) => setText(mohamed.data.products))
  }, [])

  return <apiValue.Provider value={text}>{children}</apiValue.Provider>
}

export { ApiData, apiValue }
