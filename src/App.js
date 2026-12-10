import React from 'react'
import AboutMe from './components/AboutMe'
import Introduction from './components/Introduction'
import Projects from './components/Projects'
import EmailContact from './components/EmailContact'
import './App.css'

function App () {
  return (
    <div className='App' id='start'>
      <a className='skip-link' href='#inhalt'>Zum Inhalt</a>
      <header className='site-header'>
        <div className='site-header-inner'>
          <a className='site-name' href='#start'>Xiaoyan Hou</a>
          <nav aria-label='Hauptnavigation'>
            <a href='#lebenslauf'>Lebenslauf</a>
            <a href='#projekt'>Projekt</a>
            <a href='#kontakt'>Kontakt</a>
          </nav>
        </div>
      </header>

      <main id='inhalt' tabIndex={-1}>
        <Introduction />
        <AboutMe />
        <Projects />
        <section className='content-section' id='kontakt' aria-labelledby='kontakt-titel'>
          <EmailContact />
        </section>
      </main>

      <footer className='site-footer'>
        <span>Xiaoyan Hou</span>
        <a href='https://github.com/houtuantuan'>GitHub</a>
        <a href='https://www.linkedin.com/in/xiaoyanhouwebdeveloper/'>LinkedIn</a>
        <a href='#start'>Nach oben ↑</a>
      </footer>
    </div>
  )
}

export default App
