import './App.css';
import Header from './Header';
import Footer from './Footer';

import { Container, Row, Col,Card,Button } from 'react-bootstrap';


function App() {
 let headerInfo = {
    email:'khan@gmail.com',
    phone:'97545656'
    
  }
  
  return (
    <div className="App">
      WElcome to react 
     

      <Card/>
      <Button/>
      

<Header/>


<Container>


  <Row>
    <Col className="col-12 text-center py-4">  <h1>our Course</h1>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="holder.js/100px180" />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
    </Col>
  </Row>
  
  </Container>

    <Footer headerInfo={headerInfo} cname = "wc cube tech">
      <h4> THE DATA INSIDE THE FOOTER IS CHILDREN OR CHILDREN PROPS</h4>
                </Footer>
    {/* <Footer email ="sarbaz0@gamil.com" phone="03327989874"/> */}

    </div> 

  );
}

export default App; 

// function Card(){
//   return (
//     <div className = "cardItem">simple card</div>
//   )
// }
