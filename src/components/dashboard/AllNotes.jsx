import { useNoteList } from "../../hooks/useCustomContext";
import { useTheme } from "../../hooks/useCustomContext";
import DownloadButton from "../DownloadButton";
import Sticky from "../Sticky";

const AllNotes = () => {
  const { theme } = useTheme();
  const { noteList, getFormatted } = useNoteList();

  return (
    <>
      <section className="grid gap-6 grid-cols-6 max-[100rem]:grid-cols-5 max-xl:grid-cols-4 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1"
        style={theme?.noteSectionStyles}
      >
        {noteList?.map(note => (
          <Sticky key={note?.id}
            note={note}
          />
        ))}
      </section>

      <DownloadButton className="mr-auto px-2 py-1 bg-btn-bg-dk hover:bg-btn-bg-acc text-btn-text transition cursor-pointer rounded"
        textOutput={getFormatted()}
        fileName="sticky-notes.txt"
      >(Download Notes)</DownloadButton>
    </>
  )
}

export default AllNotes