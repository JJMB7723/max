import React from "react";
import './Herosection.css';
import Carousel from 'react-bootstrap/Carousel';
import Slideimg1 from '../../Images/slide1.jpeg';
import Slideimg2 from'../../Images/slide2.jpeg';
function Herosection(){
    return(
        <section className="herosection">
             <Carousel>
                    <Carousel.Item>
                        <img src={Slideimg1} alt="img"/>
                        <Carousel.Caption>
                        <h3>Get ready for your business</h3>
                        <p>Lorem ipsum dolor sit amet consectetur ad</p>
                        <button className="btnhs1"> Discover more</button>
                        <button className="btnhs2"> Contact Us</button>
                        </Carousel.Caption>
                        
                    </Carousel.Item>
                    <Carousel.Item>
                        <img src={Slideimg2} alt="img"/>
                        <Carousel.Caption>
                        <h3>Second slide label</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                        <button className="btnhs3"> Discover more</button>
                        <button className="btnhs4"> Contact Us</button>
                        </Carousel.Caption>
                    </Carousel.Item>
                    <Carousel.Item>
                        <img src={Slideimg1} alt="img" />
                        <Carousel.Caption>
                        <h3>Third slide label</h3>
                        <p>
                            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
                         </p>
                         <button className="btnhs5"> Discover more</button>
                        <button className="btnhs6"> Contact Us</button>
                        </Carousel.Caption>
                    </Carousel.Item>
             </Carousel>
        </section>
       
    )
};

export default Herosection;