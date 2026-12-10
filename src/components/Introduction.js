import React from 'react'
import portrait from '../pics/Bewerbungsfoto-XiaoyanHou.jpg'

export default function Introduction () {
  return (
    <section className='hero' aria-labelledby='start-titel'>
      <div>
        <p className='section-label'>Softwareentwicklerin · Berlin</p>
        <h1 id='start-titel'>Xiaoyan Hou</h1>
        <p className='hero-role'>Full-Stack mit Schwerpunkt React, TypeScript und API-Integration</p>
        <p className='hero-summary'>
          Ich entwickle Webanwendungen und integriere APIs. Dabei lege ich Wert auf
          barrierefreie Oberflächen, zuverlässige Datenflüsse und wartbare Komponenten.
        </p>
        <div className='actions'>
          <a className='button-link' href='#lebenslauf'>Lebenslauf ansehen</a>
          <a className='text-link' href='#projekt'>Zur Online-Galerie →</a>
        </div>
      </div>
      <img className='portrait' src={portrait} alt='Porträt von Xiaoyan Hou' />
    </section>
  )
}
