import { capitalize } from '../../lib/functions';
const squares = [0, 1, 2, 3, 4, 5];

function ThemePreview({theme, selectTheme, currentThemeName}) {
  return (
    <div className={`border border-borders rounded-lg p-4 space-y-3 cursor-pointer ${currentThemeName === theme.name && "ring-3 ring-btn-bg-pr"}`} 
      style={theme.backgroundStyles}
      onClick={() => selectTheme(theme.name)}
    >
      <header className='flex justify-between'>
        <h3 className='text-2xl font-bold'>{capitalize(theme.name)}</h3>
        {currentThemeName === theme.name ? (
          <p className='italic font-sans'>Selected</p>
        ) : (
          <button className='px-3 py-1 rounded-full text-white bg-black cursor-pointer transition font-bold hover:bg-btn-bg-acc hover:text-btn-text leading-none font-sans'
            onClick={() => selectTheme(theme.name)}
          >Select</button>
        )}
      </header>
      <section className='grid grid-cols-3 gap-4' style={theme.noteSectionStyles}>
        {squares.map(id => (
          <div key={id} className='aspect-square' style={{...theme.noteStyles, backgroundColor: theme.noteColors[id]}}></div>
        ))}
      </section>
    </div>
  )
}

export default ThemePreview