import React from 'react'

 function Footer({headerInfo,cname ,children}) {
  // console.log(props.headerInfo.email); this first way to find
  // let {headerInfo , cname} = props; // this the second for more object to pass from parent
  // console.log(headerInfo, cname);
  
  
  return (

    //  to pass children prop
    <div>Footer  {children} 

    {/* // this is the third way to pass props */}
      {headerInfo.email} {cname} 
    {/* // <div>Footer {props.email}/{props.phone}</div> */} 
    </div>
  )
}

export default Footer;
