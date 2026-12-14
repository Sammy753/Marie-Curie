import React from 'react'
import Navbar from '../component/navbar';
import './reference.css'
import Footer from '../component/footer';

function Reference() {
  return (
    <div className='Reference'>
      <div className='navRef'><Navbar/></div>
      <div className='referenceHero'>
        <h1> Marie Curie</h1>
        <p>References and more</p>
      </div>
      <div className='referenceContent'>
        <h2>Reference</h2>
        <div className="contentCards">
          <div className="Card c1">
            <h3>Academy of Sciences</h3>
            <p>The Academy of Sciences was established by Louis’s financial controller, Jean-Baptiste Colbert, to formalize under government control earlier private meetings on scientific matters.</p>
            <a href="https://www.britannica.com/biography/Jean-Baptiste-Colbert" target='_blank'>View Resources</a>
          </div>
          <div className="Card c2">
            <h3>Investigation of Radiation</h3>
            <p>Like Thomson’s discovery of the electron, the discovery of radioactivity in uranium by French physicist Henri Becquerel in 1896 forced scientists to radically change. </p>
            <a href="https://www.britannica.com/biography/Henri-Becquerel" target='_blank'>View Resources</a>
          </div>
          <div className="Card c3">
            <h3>Naming of Curie</h3>
            <p>Curie, in physics, unit of activity of a quantity of a radioactive substance, named in honour of the French physicist Pierre Curie.</p>
            <a href="https://www.britannica.com/biography/Pierre-Curie" target='_blank'>View Resources</a>
          </div>
          <div className="Card c4">
            <h3>Women in Science</h3>
            <p>Researchers can only speculate about the relative roles of men and women thousands of years ago, as they made shelters and clothing, tamed fire.</p>
            <a href="https://www.britannica.com/science/physics-science" target='_blank'>View Resources</a>
          </div>
          <div className="Card c5">
            <h3>Britannica</h3>
            <p>From childhood she was remarkable for her prodigious memory, and at the age of 16 she won a gold medal on completion of her secondary education at the Russian ycée.</p>
            <a href="https://www.britannica.com/topic/secondary-education" target='_blank'>View Resources</a>
          </div>
          <div className="Card c6">
            <h3>Nobel Prize in Physics1903</h3>
            <p>Marie Skłodowska was born in Warsaw, Poland, to a family of teachers who believed strongly in education. </p>
            <a href="https://www.britannica.com/dictionary/prodigious" target='_blank'>View Resources</a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Reference