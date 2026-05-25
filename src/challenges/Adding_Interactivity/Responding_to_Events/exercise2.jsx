/*Stop propagation is used to only change the color of the text not increment
the counter using an arrow funciton wrapper means we have to use () to actually run
the functions when we click*/

export default function ColorSwitch(){
  function onChangeColor(){
  let bodyStyle = document.body.style;
    if (bodyStyle.backgroundColor === 'black') {
      bodyStyle.backgroundColor = 'white';
    } else {
      bodyStyle.backgroundColor = 'black';
    }
  }
  return (
    <button onClick = {e =>{
      onChangeColor();
      e.stopPropagation()}}>
      Change color
    </button>
  );
}