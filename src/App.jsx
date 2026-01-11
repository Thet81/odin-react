import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Greeting from './Greeting'
import GeekForGeek from './GeekForGeek'
import Test from './Test'
import Animal from './Animals'


function List (props) {

  // if (!props.animals) {
  //   return <div>Loading... </div>
  // }

  // if (props.animals.length === 0) {
  //   return <div>There are no animals in the list!</div>
  // }
  return (
    <>
      {!props.animals && <div>Loading... </div>}
     { props.animals && props.animals.length > 0 && ( 
        <ul>
             {props.animals.map((animal)=> {
                return <li key={animal}>{animal}</li>
             })}
        </ul>)
      }
      { props.animals && props.animals.length === 0 && <div>There is no animals</div>}
    </>
    )
}
function App() {
  const [count, setCount] = useState(0)
  // const animals = ["Dog","Cat","Pig","Duck","Larva"]
  const animals = []
  return (
    <>
      <List animals={animals}/>
    </>
  )
}

export default App
