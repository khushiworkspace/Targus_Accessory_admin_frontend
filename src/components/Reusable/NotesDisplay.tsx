import {useState} from 'react';
import { TNote, TNotesDisplayProps } from '../../types/Reusable/NotesDisplay';


export const NotesDisplay = ({ notes }:TNotesDisplayProps) => {
    const [showAllNotes, setShowAllNotes] = useState(false);
  
    const toggleShowAllNotes = () => {
      setShowAllNotes((prevShowAll) => !prevShowAll);
    };
  
    const notesToDisplay = showAllNotes ? notes : notes?.slice(0, 2);
  
    return (
      <>
        {notesToDisplay?.map((note:TNote) => (
          <ul key={note.id} style={{ listStyle: 'none'}}>
            <li>{note?.name}</li>
          </ul>
        ))}
  
        {notes && notes?.length > 2 && (
          <>
            {showAllNotes ? (
              <button onClick={toggleShowAllNotes} type="button" className="btn btn-sm btn-link">
                Show Less
              </button>
            ) : (
              <button onClick={toggleShowAllNotes} type="button" className="btn btn-sm btn-link">
                Show All
              </button>
            )}
          </>
        )}
      </>
    );
  };
  