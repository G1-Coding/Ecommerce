import React, { createContext, useState } from 'react'
export const Methods = createContext()
export default function GlobalMethod({children}) {
    const [count, setCount] = useState(1)
    const add = () => {
        setCount(count + 1)
    }

    const minus = () => {
        if(count > 1) {
            setCount(count - 1)
        }
    }
  return (
    <Methods.Provider value={{count, add, minus}}>
        {children}
    </Methods.Provider>
  )
}
