import { useState } from 'react'

import './App.css'
import Header from './Header'
import Footer from './Footer'
import Areanotes from './Areanotes'
import Notes from './Notes'

function App() {
  const[notes,setnotes] = useState([])

  function addnotes(newnote){
    setnotes((prevNote)=>[...prevNote,{...newnote,id:Date.now()}])
    console.log(notes)

  }

  function ondelete(id){
    setnotes((prevNote)=>prevNote.filter((note)=>note.id !== id))
  }

  return (
    <>
      <Header/>
      <Areanotes addnote={addnotes}/>
      <div className='grid gap-4 mt-6 sm:grid-cols-2 lg:grid-cols-3 mb-5
      '>
        {
        notes.map((note)=>(
          <Notes
          title={note.title}
          content={note.content}
          id={note.id}
          key={note.id}
          onDelete={ondelete}
          
          />
        ))
      }
      </div>
        <Footer/>
      
    </>
  )
}

export default App
