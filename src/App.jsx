import { useState , useEffect} from "react"
import Sidebar from "./components/Sidebar";
import NoteForm from "./components/Noteform";
import NoteGrid from "./components/Notegrid";
import toast, {Toaster} from "react-hot-toast";
export default function App() {

  //Adding dark mode state 
  const [darkMode, setDarkMode] = useState(false)
  //state to store all notes 
  //Load notes from localStorage initially
  const [notes, setNotes] = useState(() => {

    //Get saved notes from browser 
     const saved = localStorage.getItem("notes");

     //If notes exist convert the string into an array otherwise return the empty array
     return saved ? JSON.parse(saved) : []
  })

  const [search, setSearch] = useState("")


  //save notes to localStorage whenever notes changes 
  useEffect(() => {

      localStorage.setItem("notes", JSON.stringify(notes))
  }, [notes])

  //function to add notes 
  function addNote(text, category) {
    //Array of pastel background colors 
    const colors = [
       "bg-yellow-100",
      "bg-pink-100",
      "bg-blue-100",
      "bg-green-100",
      "bg-purple-100",
      "bg-orange-100",
    ];

    //Pick random color from array
    const randomColor = colors[Math.floor(Math.random()* colors.length)]

    //Create new note object
    const newNote = {
      id: Date.now(), //unique id using current timestamp
      text, //note text
      category,
      color: randomColor, //picking up random background color
      createdAt: new Date().toLocaleString(), //current data & time

    }
    //Add new note at the beginning of the array
    setNotes([newNote, ...notes]);
    toast.success('Note Added!')
  }

    //Function to delete existing notes 
    function deleteNote(id){
      //Keep all notes excepted selected note
      const filteredNotes = notes.filter(
      (note) => note.id !== id
      )

      //update state
      setNotes(filteredNotes);
      toast.error('Note Deleted!')
    }

    //Function to edit existing note
    function editNote(id, updatedText ){
        //Loop through all notes 
        const updated = notes.map((note) => 
            //If match note is found
            note.id === id 
            ? {...note, text: updatedText} // new copy of note generated with updated text
            : note
        )
        //Update state with edited notes 
        setNotes(updated);
    }

    //Function to filter notes based on search input 
  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(search.toLowerCase())
  )

  return(
    <div
      className={`min-h-screen p-5 transition-all duration-300 ${darkMode
          ? "bg-gray-900"
          : "bg-[#f5f6fb]"
        }`}
    >
        {/* Main container */}
        <div className="bg-white rounded-3xl shadow-lg flex overflow-hidden">
          <Sidebar notes={notes}/>
            <Toaster/>
          <main className="flex-1 p-8">
            <div className="text-center mb-10s">
            <h1 className="text-5xl font-bold text-gray-800">
              Notes App
            </h1>
            <p className="text-gray-500 mt-3 text-lg">
              Write, Organize and keep your notes safe 
            </p>
            </div>

            <div className="mb-6">
              <input
              type="text"
              placeholder="Search here..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none shadow-sm"
              />

              {/* <button 
            onClick={() => {
              setDarkMode(!darkMode)
            }}
            className="bg-black text-white px-6 rounded-2xl"
            >
                {darkMode ? 'Light Mode' : 'Dark Mode'}
            </button> */}
            </div>

            

            <NoteForm addNote={addNote}/>

            <NoteGrid
             notes={filteredNotes}
             editNote={editNote}
             deleteNote={deleteNote}
            />
          </main>
        </div>
    </div>
  )
}