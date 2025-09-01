import { useNoteList } from "../../hooks/useCustomContext";
import { useTheme } from "../../hooks/useCustomContext";
import Sticky from "../Sticky";

const AllNotes = () => {
  const { theme } = useTheme();
  const { noteList } = useNoteList();

  return (
    <section className="grid gap-6 grid-cols-6 max-[100rem]:grid-cols-5 max-xl:grid-cols-4 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1"
      style={theme?.noteSectionStyles}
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