import './App.css';
import { Route, Routes } from 'react-router-dom';
import HomePages from './Components/Pages/Shop';
import Register from './Components/Pages/User/Register';
import Footer from './Components/Organims/Footer';
import { appRoutes } from './Components/routes/Routes';
import { PrivateRoute } from './Components/routes/PrivatRoute';
 

function App() {
  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<HomePages />} />
          <Route path="/register" element={<Register />} />
          <Route path="/footer" element={<Footer />} />

          {/* ✅ Aquí está corregido */}
          {appRoutes.map((route) => {
            if (route.role === 'guest') {
              return (
                <Route
                  key={route.path}
                  path={route.path}
                  element={route.element}
                />
              );
            }

            // Si es privada (user o admin)
            return (
    <Route
      key={route.path}
      path={route.path}
      element={
        <PrivateRoute allowedRoles={[route.role]}>
          {route.element}
        </PrivateRoute>
      }
    />
            );
          })}
        </Routes>
      </div>
    </>
  );
}

export default App;
