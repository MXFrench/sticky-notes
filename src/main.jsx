import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ThemeProvider from './context/ThemeContext.jsx'
import NoteListProvider from './context/NoteListContext.jsx'
import CustomThemeProvider from './context/CustomThemeContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <NoteListProvider>
        <CustomThemeProvider>
          <App />
        </CustomThemeProvider>
      </NoteListProvider>
    </ThemeProvider>
  </StrictMode>,
)
