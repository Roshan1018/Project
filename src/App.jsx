
import './App.css'
import Hero from './components/Hero'
import Product from './components/Product'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Topic from './components/Topic';
import Card from './components/Card'
import Testimonials from './components/Testimonial';

function App() {


  return (
   <div>
                <Navbar/>

                <Hero/>
                <Product/>
                <Topic/>
                <Testimonials/>
                <Card/>
               <Footer/>
   </div>
  )
}

export default App
