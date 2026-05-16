import NoteCard from "./NoteCard";

export default function NoteGrid({notes, editNote, deleteNote}) {


    if(notes.length === 0 ){
        return(
            <div className="text-center text-gray-400 text-xl mt-20 ">
                No notes yet...
            </div>
        );
    }

    return(
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {
                notes.map((note) => {
                        return(
                            <NoteCard
                            key={note.id}
                            note={note}
                            editNote={editNote}
                            deleteNote={deleteNote}
                            />
                        )
                })
            }
        </div>
    )
}