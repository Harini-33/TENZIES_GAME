
function Die(props) {

  const styles = {
    backgroundColor: props.isHeld ? "#59E391" : "white"
  };

  return (
    <button
      className="die"
      style={styles}
      onClick={props.hold}
      aria-pressed={props.isHeld}
      aria-label={`Die showing ${props.value}${
        props.isHeld ? ", held" : ""
      }`}
    >
      {props.value}
    </button>
  );
}

export default Die;
