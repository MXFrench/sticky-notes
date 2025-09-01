import { useNoteList } from "../../context/NoteListContext"
import Sticky from "../Sticky";

const noteSectionStyles = {}; // replace THEME_CONTEXT_UPDATE

const AllNotes = () => {
  const { noteList } = useNoteList();

  return (
    <section className="grid gap-6 grid-cols-6 max-[100rem]:grid-cols-5 max-xl:grid-cols-4 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1"
      style={noteSectionStyles}
    >
      {noteList?.map(note => (
        <Sticky key={note?.id}
          note={note}
        />
      ))}
    </section>
  )
}

export default AllNotes