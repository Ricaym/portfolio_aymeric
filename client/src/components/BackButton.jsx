function BackButton({ onBack }) {
	return (
		<button type="button" onClick={onBack} className="BackButton">
			← Back
		</button>
	);
}

export default BackButton;