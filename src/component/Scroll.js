import React from 'react';

const Scroll = (props) => {
   return (
   	<div  style={{overflowY: 'scroll', border: '5px solid #ADD8E6 ',boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)', borderRadius: '15px' , height: '800px'}}>
   		{props.children}
   	</div>
 
   	);
};

export default Scroll;