import './App.css';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import { useContext } from 'react';
import { AuthContext } from './components/context/AuthContext';
import {
  Route,
  Routes,
  BrowserRouter,
  Navigate
} from "react-router-dom";


function App() {


  const { currentUser } = useContext(AuthContext);

  const PrivateRoute = ({ children }) => {
    if (!currentUser) {
      return <Navigate to="/login" />
    }

    return children
  }

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/'>
            <Route index element={<PrivateRoute>
              <Home />
            </PrivateRoute>} />
            <Route exact path='/login' element={<Login />} />
            <Route exact path='/register' element={<Register />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
