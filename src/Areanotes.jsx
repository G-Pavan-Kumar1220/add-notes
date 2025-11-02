import React, { useState } from 'react'

function Areanotes(props) {
  const [note, setNote] = useState({ title: "", content: "" })

  function handler(event) {
    const { name, value } = event.target
    setNote(prevNote => ({
      ...prevNote,
      [name]: value
    }))
  }

  function update(e) {
    e.preventDefault()
    const { title, content } = note
    if (!title && !content) return
    props.addnote({ title, content })
    setNote({ title: "", content: "" })
  }

  return (
    <center>
      <div className='bg-gray-700 h-70 w-100 border-2 border-amber-100 rounded-4xl'>
        <div>
          <div className='m-0.5 rounded-2xl text-2xl font-bold text-yellow-400'>
            Type your notes
          </div>
          <input
            type="text"
            name='title'
            placeholder='Enter title'
            value={note.title}
            onChange={handler}
            className='bg-white h-10 w-70 rounded-2xl pl-2.5'
          />
          <textarea
            placeholder='Enter Your Notes description'
            name='content'
            rows={5}
            value={note.content}
            onChange={handler}
            className='bg-white mt-1 w-70 rounded-2xl pt-2.5 pl-2.5'
          />
        </div>
        <button
          onClick={update}
          className='bg-white w-40 h-10 mt-1.5 text-2xl rounded-2xl text-pink-400 font-bold'
        >
          Add notes
        </button>
      </div>
    </center>
  )
}

export default Areanotes
