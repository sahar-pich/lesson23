import './App.css'
// import Albums from './components/Albums'
import Mount from './components/Mount'
import Count from './components/Count'
import Total from './components/Total'
import Clean from './components/Clean'
import Parent from './components/Parent'

function App() {
  return (
    <>
      <Parent />
      <Clean />
      <Total />
      <Count />
      <Mount />
      {/* <Albums /> */}
    </>
  )
}

export default App
