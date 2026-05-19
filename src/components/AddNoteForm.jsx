import { useState } from "react"


const AddNoteForm = ({setNotes}) => {
    
    const [title, setTitle] = useState ("")
    const [content, setContent] = useState ("")

    function onSubmit (e) {
        e.preventDefault()
        const note = {title: title, content: content}
        setNotes((pre)=>[...pre, note])
        setTitle("")
        setContent("")
    }

  return (
    <form action="" onSubmit={(e)=> onSubmit(e)}
    className="w-60 h-80 bg-amber-300 flex flex-col gap-8 justify-center items-center rounded-2xl p-10">
        <div>
            <label htmlFor="title" className="border-2 border-black p-3 rounded-md">
                <input 
                type="text" 
                value={title}
                onChange={(e)=> setTitle(e.target.value)}
                placeholder="title"
                required
                />
            </label>
            
        </div>
        <div>
            <label htmlFor="content">

                <textarea name="" id="" 
                placeholder="content" 
                value={content}
                onChange={(e)=> setContent(e.target.value)}
                className="border-2 border-black p-3 rounded-md">

                </textarea>
            </label>
        </div>

        <button type="submit" className="bg-amber-500 px-5 py-3 rounded-md">ADD NOTE</button>
    </form>
  )
}

export default AddNoteForm;