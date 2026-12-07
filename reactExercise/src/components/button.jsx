import './App.css';

export default function Button() {


  function changeTheme() {

    const body = document.querySelector('div')

    if (body.className === 'light') {
      body.className = 'dark'
    } else {
      body.className = 'light'
    }
  }

  return (
    <div className='buttonBody '>
      <button onClick={changeTheme}>
        Change Theme
      </button>
    </div>
  );
}