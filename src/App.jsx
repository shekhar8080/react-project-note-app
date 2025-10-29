
import { useState } from 'react'

const App = () => {
  const [title, settitle] = useState('')
  const [details, setdetails] = useState('')
  const [task, setTask] = useState([])


  const formHandeler = (e) => {
    e.preventDefault()
    const copyTask = [...task]
    copyTask.push({ title, details })
    setTask(copyTask)
    settitle('')
    setdetails('')
  }

  const deleteNote=(idx)=>{
    const copyTask = [...task]
    copyTask.splice(idx,1)
    setTask(copyTask)
  }


  return (
    <div className='bg-black h-screen text-white lg:flex'>
      <form className='flex flex-col items-start lg:w-1/2 p-5 gap-4'
        onSubmit={(e) => {
          formHandeler(e)
        }}>
        <h1 className='text-2xl font-bold'>Add Your Notes</h1>
        <input className='rounded border-2 px-5 py-2 outline-none w-full flex flex-row items-start'
          onChange={(e) => {
            settitle(e.target.value)
          }}
          value={title}
          type="text" placeholder='Enter Your Note Title' />
        <textarea className='border-2 px-5 py-2 h-35 w-full flex flex-row items-start'
          value={details}
          onChange={(e) => {
            setdetails(e.target.value)
          }}
          placeholder='Enter Details' name="" id=""></textarea>
        <button className='bg-white text-black h-10 outline-none rounded w-full'>Add Notes</button>
      </form>
      <div className='lg:w-1/2 lg:border-l-2 p-10'>
        <h1 className='text-3xl font-bold mb-3'>Recent Notes</h1>
        <div className='flex gap-5 flex-wrap h-full overflow-auto'>
          {task.map(function (elem, idx) {
            return <div key={idx} className="flex flex-col justify-between items-start relative h-50 w-40 mb-10 p-3 bg-cover bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] rounded-2xl">
              <div>
                  <h2 className='text-black font-bold mt-2 ml-4'>{elem.title}</h2>
                  <p className='text-gray-700 font-normal ml-1 flex flex-wrap'>{elem.details}</p>
              </div>
                  <button onClick={()=>{
                    deleteNote(idx)
                  }} 
                  className='bg-red-400 py-1 text-xs px-1 cursor-pointer active:scale-95 w-full rounded'>Delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App
