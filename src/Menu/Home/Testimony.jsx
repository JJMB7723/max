import React from "react";
import Carousel from 'react-bootstrap/Carousel';
import Testimg from '../../Images/testimonials-01.jpg'

function Testi(){ 
    return(
        <section className="testi">
             <Carousel data-bs-theme="dark">
                <Carousel.Item>
                    <img src={Testimg} alt="img" />
                    <Carousel.Caption>
                    <p>“Etiam id ligula risus. Fusce fringilla nisl nunc rutrum lectus cursus nec. In blandit nibh dolor, at rutrum leo accumsan porta. Nullam pulvinar eros porttitor risus condimentum tempus.”</p>
                     <h5>Andrew Garfield CTO of Mexant</h5> 
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <img src={Testimg} alt="img" />
                    <Carousel.Caption>
                        <p>“Etiam id ligula risus. Fusce fringilla nisl nunc, nec rutrum lectus cursus nec. In blandit nibh dolor, at rutrum leo accumsan porta. Nullam pulvinar eros porttitor risus condimentum tempus.”</p>
                         <h5>Andrew Garfield CTO of Mexant</h5>   
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <img src={Testimg} alt="img" />
                    <Carousel.Caption>
                      <p>“Etiam id ligula risus. Fusce fringilla nisl nunc, nec rutrum lectus cursus nec. In blandit nibh dolor, at rutrum leo accumsan porta. Nullam pulvinar eros porttitor risus condimentum tempus.”</p>
                      <h5>Andrew Garfield CTO of Mexant</h5> 
                    </Carousel.Caption>
                </Carousel.Item>
             </Carousel>
         </section>    
    )
};

export default Testi;