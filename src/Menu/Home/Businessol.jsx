import React from "react";
import './Businessol.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';



function Business(){
    return(
        <section className="busin">
            <Container fluid>
                <Row>
                    <Col md={6}>
                    <h1>Business Solutions and Crypto Investments</h1>
                    </Col>              
                    <Col md={6}>
                    <button className="busbtns1">Discover More</button>
                    <button className="busbtns2">Contact Us</button>
                    </Col>
                </Row>
                
            </Container>
        </section>
    )
};

export default Business;