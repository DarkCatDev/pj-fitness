import './App.css'
import './css/style.css'

import img1 from './assets/4.png'
import img2 from './assets/5.png'
import img3 from './assets/7.png'

function App() {

  return (
    <>
      <section id='hero' className='hero'>
        
        <nav className='navi'>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </nav>

        <div className="hero-content">
          <div className='img-class'><img src={img1} alt="" /></div>
          <div>
            <h1>PJ Fitness</h1>
            <p>Your journey to a healthier lifestyle starts here!</p>
          </div>
          <div className='img-class'><img src={img2} alt="" /></div>
        </div>
      </section>

      <section className="c-section">
        <div className='img-class'><img src={img3} alt="" /></div>
        <div>
          <div className="box-container">
            <h2>Our Services</h2>
            <div className="box">
              <h3>Personal Training</h3>
              <p>Get personalized workout plans and one-on-one coaching to achieve your fitness goals.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default App
