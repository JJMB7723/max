import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import'./Footer.css'
function Footer(){
    return(
     <footer className='footers'>
       <Container>
      <Row>
        <Col md={3}></Col>
        <Col md={6}>
        <div className="footermy">
            <h2>Copyright © 2022 Mexant Co., Ltd. All Rights Reserved Designed by TemplateMo</h2>
        </div>
        
        </Col>
        <Col md={3}></Col>
      </Row>
    </Container>

     </footer>
    )
};

export default Footer;