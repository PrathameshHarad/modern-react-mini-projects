const NoteList = ({ notes, deleteNote }) => {
  const priorityColors = {
    High: "border-red-500",
    Medium: "border-yellow-500",
    Low: "border-green-500",
  };

  if (notes.length === 0) {
    return <p className="text-center text-gray-500">No Notes Yet</p>;
  }
  return (
    <div className="space-y-4">
      {notes.map((note) => (
        <div
          key={note.id}
          className={`p-4 bg-white rounded-lg shadow-md border-l-4 ${
            priorityColors[note.priority] || ""
          }`}
        >
          <h3 className="text-lg font-bold">{note.title}</h3>
          <p className="text-sm text-gray-600">Category: {note.category}</p>
          <p className="text-sm text-gray-600">Priority: {note.priority}</p>
          <p className="text-sm text-gray-600">
            Description: {note.description}
          </p>
          <button
            onClick={() => deleteNote(note.id)}
            className="mt-3 text-red-500 cursor-pointer transition hover:text-red-700"
          >
            🗑Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default NoteList;
