import React, { useContext } from 'react'
import { ThemeContext } from './ThemeProvider'
function ThemeButton() {

   const {theme,toggleTheme} = useContext(ThemeContext)

  return (
   <button
   onClick={toggleTheme}
   style={{
    backgroundColor: theme === 'light'? '#fff' :'#333',
    color:theme ==='light'?'#000' :'#fff'
   }}
   >
    Toggle button
   </button>
  )
}

export default ThemeButton