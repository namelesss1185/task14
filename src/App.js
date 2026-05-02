import './mystyle.css';
import MyNav from './layout/MyNav';
import Main from './layout/Main';
import Hero from './components/Hero';

import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="themainone">
      <MyNav/>
      <Main>
        <Hero/>
      </Main>
    </div>
  );
}

export default App;
