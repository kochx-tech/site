import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/archivo/400.css'
import '@fontsource/archivo/500.css'
import '@fontsource/archivo/600.css'
import '@fontsource/archivo/700.css'
import '@fontsource/archivo/800.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import '../styles.css'
import './allzy.css'
import { LangProvider } from '../i18n'
import { allzy } from './content'
import { AllzyPage } from './AllzyPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider meta={{ pt: allzy.pt.meta, en: allzy.en.meta }}>
      <AllzyPage />
    </LangProvider>
  </StrictMode>,
)
