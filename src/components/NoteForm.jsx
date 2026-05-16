import { useState } from "react"

export default function NoteForm({ addNote }) {

    const [input, setInput] = useState("");
    const [category, setCategory] = useState('Personal')
    function handleSubmit(e) {
        //prevents the page refresh
        e.preventDefault()

        //Remove extra spaces and check if input is empty if the input is empty stop execution of the function 
        if (!input.trim()) return;

        //Call the addNote function from parent and send current input as argument 
        addNote(input, category);

        //Clear input field after adding note
        setInput("")
    }
    return (
        //    Form container here 

        <form
            onSubmit={handleSubmit}
            className="flex gap-4 b-10"
        >
            <input
                type="text"
                placeholder="Write a note..."

                //Controlled input value
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-white border border-gray-200 rounded-2xl px-6 py-5 text-lg outline-none shadow-sm"

            />

            {/* Category section */}
            <select
                value={category}
                onChange={(e) =>
                    setCategory(e.target.value)
                }
                className="border border-gray-200 rounded-2xl px-4 bg-white"
            >
                <option value="Personal">
                    Personal
                </option>

                <option value="Work">
                    Work
                </option>

                <option value="Study">
                    Study
                </option>

                <option value="Ideas">
                    Ideas
                </option>
      </select>
            {/* Submit button */}
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 rounded-2xl text-lg font-medium transition">

                + Add Note

            </button>
        </form>
    )
}