import Header from './components/Header/Header.jsx';
import Navbar from './components/NavBar/Navbar.jsx';
import Profile from './components/Profile/Profile.jsx';

import './App.css';

const App = () => {
  return (
     <div className='App'>
      <div className="AppWrapper">
        <Header />
        <Navbar />
        <Profile />
    </div>
    <div className='grid'>
        <div className='body-grid'>
          <div className='body-item'><a href='#'>Item 1</a></div>
          <div className='body-item'><a href='#'>Item 2</a></div>
          <div className='body-item'><a href='#'>Item 3</a></div>
          <div className='body-item'><a href='#'>Item 4</a></div>
          <div className='body-item'><a href='#'>Item 5</a></div>
          <div className='body-item'><a href='#'>Item 6</a></div>
        </div>
    </div>
    <h1>Имена областей</h1>
    <div className='grid_wrapper'>
      <header className='grid_header'>Шапка</header>
      <aside className='grid_side'>Сайдбар</aside>
      <main className='grid_content'>Контент</main>
    </div>
  </div>
  );
}



export default App;
