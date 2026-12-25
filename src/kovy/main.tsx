import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/archivo/400.css'
import '@fontsource/archivo/800.css'
import '@fontsource/jetbrains-mono/500.css'
import '@fontsource/space-grotesk/500.css'
import '@fontsource/space-grotesk/700.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '../styles.css'
import './kovy.css'
import { LangProvider } from '../i18n'
import { KovyPage } from './KovyPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
      <KovyPage />
    </LangProvider>
  </StrictMode>,
)
