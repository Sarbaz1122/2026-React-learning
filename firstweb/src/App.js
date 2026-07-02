import logo from './logo.svg';
import './App.css';
import Header from './Header';
import Footer from './Footer.jsx';

function App() {
  
  return (
    <div className="App">
      WElcome to react 
      <div className ="row">
      <Card/>
      <br></br>
      <Card/>
      </div>
    <Footer/>
<Header/>
    </div> 

  );
}

export default App;

function Card(){
  return (
    <div className = "cardItem">simple card</div>
  )
}
