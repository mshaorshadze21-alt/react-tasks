
import NoteCard from "./NoteCard"

 const NoteLists = ({notes}) => {

    console.log(notes)
  return (
    <div className="flex justify-center items-start gap-5">
        {notes.map((note)=>{
            return (
                <NoteCard key = {note.title} note = {note}/>
            )
        })}
    </div>
  )
}

export default NoteLists
