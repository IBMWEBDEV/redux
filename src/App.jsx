import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { increment } from './slice/counterSlice'
 

function App() {
  const count = useSelector((state)=> state.counters.value)
const dispatch = useDispatch()
 
 const handleIncrement = () =>{
  console.log();
  dispatch(increment())
 }
  return (
<h1>
 count:{count} 
 <button onClick={handleIncrement}>Increment</button>
</h1>
  )
}

export default App
