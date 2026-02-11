import React, { useEffect, useState } from 'react'

const MainSec = () => {
    const [notes, setNotes] = useState(() => {
    const stored = localStorage.getItem("notes");
  return stored ? JSON.parse(stored) : [];
});

    const [title, setTitle] = useState("")
    const [content, setContent] =useState("");
    const [editId, setEditId] = useState(null)

    const updatenotes = () => {

    }

   useEffect(() => {
   localStorage.setItem("notes", JSON.stringify(notes));
   }, [notes]);

    const  handleaddnotes = () => {
    if(!title.trim() || !content.trim()) return alert("please fill all the credintials")
         
    if (editId !== null) {
      const updatedNotes = notes.map((note) =>
        note.id === editId
          ? { ...note, title: title, content: content }
          : note 
      );

      setNotes(updatedNotes);
      setEditId(null); 
    }else{
        const newNotes = {
        id: Date.now(),
        title,
        content,
    } ;
    setNotes([...notes,newNotes]);
    setTitle("");
    setContent("")
    }
};
    const handleDelete = (id) => {
        const filternotes = notes.filter((n) => n.id !== id);
        setNotes(filternotes)
    }
    const handleedit =(note) => {
        setEditId(note.id);
        setTitle(note.title);
        setContent(note.content)
    }

  return (
    <>
    <div className='w-400px bg-amber-800 text-white m-2 p-2'>
        <h1>Hamid</h1>

        <input className='border-2 '
         type="text" 
        placeholder='title'
        value ={title}
        onChange={(e)=> setTitle(e.target.value)}/>

        <br /> <br />
         <textarea className='border-2 m-2 p-4'
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <br /><br />
      <button className='border-2 m-2 p-2' onClick={handleaddnotes}>
      {editId !== null ? "Updates notes" : "Add notes"} </button>

      {notes.length === 0 ? (
        <p>No notes available</p>
      ) : (
        notes.map((note) => (
          <div key={note.id} style={{ border: "1px solid black", margin: "10px 0", padding: "10px" }}>
            <h3>Title: {note.title}</h3>
            <p>Descriptions: {note.content}</p>
            <button onClick={() => handleedit(note)}>edit</button> <br />

            <button onClick={() => handleDelete(note.id)}>Delete</button>
          </div>
        ))
      )}



    </div>
      

      
    </>
  )
}

export default MainSec
