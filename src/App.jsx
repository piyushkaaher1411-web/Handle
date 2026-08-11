import React from 'react'

const App = () => {
  function aa(event){
    console.log(event.target.value)
  }
  return (
    <div>
      <input type="text"onChange={aa}></input>
    </div>
  )
}

export default App
