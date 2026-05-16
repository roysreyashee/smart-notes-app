import { NotebookPen, Trash2, Sun } from "lucide-react";

export default function Sidebar({ notes }) {
  return (
    <aside className="w-[260px] bg-[#f8f7fc] p-6 border-r">
      
      <div className="flex items-center gap-3 mb-12">
        <div className="bg-indigo-500 p-3 rounded-xl text-white">
          <NotebookPen />
        </div>

        <h2 className="text-2xl font-bold text-indigo-600">
          Notes App
        </h2>
      </div>

      <div className="space-y-4">
        
        <div className="bg-indigo-100 text-indigo-700 flex justify-between items-center px-4 py-4 rounded-xl">
          <div className="flex items-center gap-2">
            <NotebookPen size={20} />
            <span className="font-medium">
              All Notes
            </span>
          </div>

          <span className="font-bold">
            {notes.length}
          </span>
        </div>

        <div className="flex justify-between items-center px-4 py-4 rounded-xl hover:bg-gray-100 cursor-pointer">
          
          <div className="flex items-center gap-2">
            <Trash2 size={20} />
            <span>Trash</span>
          </div>

          <span>0</span>
        </div>
      </div>

      <div className="mt-[420px]">
        <div className="flex items-center gap-3 text-gray-500">
          <Sun size={20} />
          
          <div>
            <p className="font-medium">
              Built with ❤️
            </p>

            <p className="text-sm">
              Using React & localStorage
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}