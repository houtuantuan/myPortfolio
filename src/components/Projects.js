import React from 'react'
import galleryImage from '../pics/colorGallery.png'

export default function Projects () {
  return (
    <section className='content-section' id='projekt' aria-labelledby='projekt-titel'>
      <h2 id='projekt-titel'>Projekt</h2>
      <article className='project-card'>
        <img src={galleryImage} alt='Screenshot der Online-Galerie' loading='lazy' />
        <div className='project-copy'>
          <p className='section-label'>Eigenprojekt · November 2026</p>
          <h3>Online-Galerie mit semantischer Bildsuche</h3>
          <p>
            In meiner Online-Galerie kann man Bilder mit einer kurzen Beschreibung suchen,
            etwa „ein See im Nebel“. Die Suche nutzt Gemini-Embeddings und Vektorähnlichkeit,
            um passende Bilder anhand der Bedeutung der Anfrage zu finden.
          </p>
          <p className='project-stack'>Python · FastAPI · React · MongoDB · Gemini API</p>
          <div className='actions'>
            <a className='button-link' href='https://houtuantuan.github.io/Online-Gallerie-Frontend/'>
              Galerie öffnen
            </a>
            <a className='text-link' href='https://github.com/houtuantuan/Online-Gallerie-Frontend'>
              Frontend auf GitHub →
            </a>
          </div>
        </div>
      </article>
    </section>
  )
}
