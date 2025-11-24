type Note = {
  _id: string;
  title: string;
  description?: string;
  createdAt: string;
};

export default function NoteCard({ note }: { note: Note }) {
  return (
    <div className="bg-white p-4 rounded shadow-sm">
      <h3 className="font-semibold">{note.title}</h3>
      <p className="text-sm mt-2 text-slate-600">{note.description}</p>
      <div className="text-xs text-slate-400 mt-3">
        {new Date(note.createdAt).toLocaleString()}
      </div>
    </div>
  );
}
