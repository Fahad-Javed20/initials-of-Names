
import './App.css'
import NameCard from './components/NameCard'

function App() {
  

  return (
    <>
    <div className='flex flex-col space-y-4'>

      <NameCard name='Abdul Wahab' jobTitle='Developer' id={1}/>
      <NameCard name='Zubair Abdullah' jobTitle='Designer' id={2}/>
      <NameCard name='Fahad Bin Javed' jobTitle='Project Manager' id={3}/>
    </div>
    </>
  )
}

export default App
