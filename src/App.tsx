import { Footer } from './components/Footer'
import { Header } from './components/Header'
import type { Lang } from './content'
import { LangProvider } from './i18n'
import { Brand } from './sections/Brand'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Name } from './sections/Name'
import { Positioning } from './sections/Positioning'
import { Process } from './sections/Process'
import { Products } from './sections/Products'
import { Services } from './sections/Services'

export default function App({ lang }: { lang?: Lang }) {
  return (
    <LangProvider lang={lang}>
      <Header />
      <main>
        <Hero />
        <Brand />
        <Positioning />
        <Services />
        <Products />
        <Process />
        <Name />
        <Contact />
      </main>
      <Footer />
    </LangProvider>
  )
}
