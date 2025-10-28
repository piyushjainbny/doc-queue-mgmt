import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar.jsx'
import ReceptionistScreen from './screens/ReceptionistScreen.jsx'
function App() {
  
return (
      <div className='web'>
        <Navbar/>
        <ReceptionistScreen/>
    </div>
  )
}

export default App
