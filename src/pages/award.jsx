import React from 'react'
import Navbar from '../component/navbar';
import Footer from '../component/footer';
import './award.css'

function Award() {
  return (
    <div className='award'>
      <div className='navAward'><Navbar/></div>
      <div>
        <div className='awardHero'>
          <h1> Marie Curie</h1>
          <p>Award and Honors</p>
        </div>
        <div className='awardContent'>
          <h2>Award and Honors</h2>
          <div className="content">
            <p>
              Marie Curie was awarded the 1903 Nobel Prize in Physics for her research into the phenomenon of radioactivity. She shared the prize with her husband, Pierre Curie, and French physicist Henri Becquerel. This made her the first woman ever to win a Nobel Prize. 
              The prize recognized their joint research on radiation phenomena, with Henri Becquerel receiving one half and Marie and Pierre Curie the other half. Their work focused on spontaneous radiation, which Marie Curie named "radioactivity". This award established Marie Curie as a leading scientist. 
            </p>
            <p>
              She broke new ground for women in science: she was, for example, the first woman to receive a doctor of science degree in France, the first woman to win Nobel Prize, the first woman to lecture at the Sorbonne, the first person to win two Nobel Prizes, and the first Nobel Laureate whose child also won a Nobel Prize.
            </p>
            <ul>
              <li>Education: Earned her doctorate in France, overcoming initial denial of higher education in Poland.</li>
              <li>Academia: Became the first woman professor at the University of Paris (Sorbonne).</li>
              <li>Discoveries: Coined the term "radioactivity," discovered Polonium and Radium, and developed portable X-ray units (Petites Curies) for WWI.</li>
              <li>Inspiration: Her groundbreaking work and perseverance inspired countless women to pursue scientific careers, proving women could excel in male-dominated fields.</li>
            </ul>
            <p>
              <strong>Impact on Women in Science: </strong>
              Curie's life demonstrated that women possessed the intellect and capability for top-tier scientific work, challenging societal norms and opening doors for women in STEM fields. She became a powerful symbol, showing that barriers could be overcome through dedication and brilliance, making her one of history's most influential figures for women in science Through her relentless dedication, brilliant research, and sheer perseverance in a male-dominated field, Marie Curie inspired generations of women to pursue careers in science, research, and academia. 
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  )
}

export default Award