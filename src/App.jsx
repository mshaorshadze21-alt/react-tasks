import { useEffect, useState } from 'react'

import './App.css'

import NoteLists from './components/NoteLists'

import AddNoteForm from './components/AddNoteForm'

function App() {

  const [notes, setNotes] = useState([])

  const[notesCount, setNotesCount] = useState(0)

  useEffect
  

  return (
    <div className='h-screen p-20 flex flex-col justify-between items-center gap-20 bg-orange-100'>
      <AddNoteForm setNotes = {setNotes}/>

      <NoteLists notes={notes}/>
    </div>
  )
}

export default App
