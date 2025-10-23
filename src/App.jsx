import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { increment } from './slice/counterSlice'
import { decrement } from './slice/counterSlice'
 
 

function App() {
  const count = useSelector((state)=> state.counters.value)
const dispatch = useDispatch()
 
 const handleIncrement = () =>{
  console.log();
  dispatch(increment())
 }
 const handledecrement = () =>{
  console.log();
  dispatch(decrement())
 }
  return (
<h1>
  <button onClick={handleIncrement}>Increment</button>
 count:{count} 
 <button onClick={handledecrement}>decrement</button>
</h1>
  )
}

export default App
