// Animals.jsx

function Animal () {
	const animals = ["Lion","Cow","Snake","Lizard"];

	return (
		<div>
			<h1>Animal</h1>
			<ul>
				{
					animals.map((animal)=> {
						return <li key={animal}>{animal}</li>
					})
				}
			</ul>
		</div>
	)
}

export default Animal;