


const NoteCard = ({note}) => {
    
    const {title, content} = note


  return (
    <div className="bg-amber-500 border-2 border-black rounded-md text-gray-800 font-bold text-md p-4 w-fit max-w-60">
        <h1>Title: {title}</h1>
        <p className="flex flex-wrap">Content: {content}</p>
    </div>
  )
}

export default NoteCard