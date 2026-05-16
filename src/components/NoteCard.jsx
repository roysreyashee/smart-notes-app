import { Pencil } from "lucide-react";
import { use } from "react";
import { useState } from "react"

export default function NoteCard({ note, editNote, deleteNote }) {

    //State to track whether the note is in editmode or not 
    // false = normal mode
    // true = edit mode
    const [isEditing, setIsEditing] = useState(false);

    //State to store updated note text while editing 
    //Initially set to existing note text
    const [updatedText, setUpdatedText] = useState(note.text);

    //function to save edited mode 
    function handleSave() {
        //Call editnote function from parent component 
        //Send note id and updated text
        editNote(note.id, updatedText);

        //setIsEditing set to false after edit is done
        setIsEditing(false);
    }
    return (
        <div className={`${note.color} p-6 rounded-3xl shadow-sm min-h-[260px] flex flex-col justify-between`}> 
                {/* Top section */}
                <div>
                    { isEditing?
                        (
                            <textarea
                                value={updatedText}

                                //Update state while typing 
                                onChange={(e) => setUpdatedText(e.target.value)}

                                className="w-full p-3 rounded-xl border outline-none"
                                rows={5}
                            />
                        )    : 
                        (
                            //Normal note text display
                            <p className="text-gray-800 text-lg whitespace-pre-wrap">
                                {note.text}
                            </p>
                        )
                }
                </div>
                <p className="text-sm font-medium mt-2 text-indigo-600">
  {note.category}
</p>
                {/* Bottom Section */}
                <div>
                    <p className="text-sm text-gray-500 mt-6">
                        {note.createdAt}
                    </p>

                    {/* Action Buttons */}

                    <div className="flex gap-3 mt-4">
                        {
                            isEditing ? 
                            (
                                <button onClick={handleSave}
                                className="text-white bg-green-500 p-3 rounded-xl"
                                > 
                                    Save
                                </button>
                            ) :
                            (
                                //Edit button
                                <button
                                //Enable editing mode onClick
                                onClick={() => setIsEditing(true)}

                                className="border border-indigo-400 text-indigo-600 p-3 rounded-xl"
                                >   
                                    <Pencil size={18}/>
                                </button>
                            )
                        }

                        {/* Delete Button */}
                        <button
                        onClick={() => deleteNote(note.id)}
                        className="border border-red-400 text-red-500 p-3 rounded-xl"
                        >
                            Delete
                        </button>
                    </div>
                </div>
        </div>
    )
}