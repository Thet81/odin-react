// GeekForGeek.jsx
import {useState} from 'react';

function GeekForGeek () {
	const [message,setMessage] = useState('Hello');

	return (
		<div style={{ textAlign: 'center', marginTop:"50px"}}>
			<h1>{message}</h1>
			<button onClick={()=> setMessage('Bye')}>Change Text</button>
		</div>
	)
}

export default GeekForGeek;