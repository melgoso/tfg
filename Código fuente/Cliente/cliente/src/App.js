import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/header/header';
import HeaderRefugio from './components/headerRefugio/headerRefugio';
import Footer from './components/footer/footer';
import Refugios from './components/listRefugios/listRefugios';
import Mascotas from './components/listMascotas/listMascotas';
import Anuncio from './components/mascota/mascota';
import Busqueda from './components/busquedaAvanzada/busquedaAvanzada';
import Refugio from './components/refugio/refugio';
import Login from './components/login/login';
import SignUp from './components/signup/signUp';
import SignUpRefugio from './components/signupRefugio/signupRefugio';
import Perfil from './components/perfil/perfil';
import PerfilRefugio from './components/perfilRefugio/perfilRefugio';
import MisMascotas from './components/misMascotas/misMascotas';
import ProtectedRoute from './utils/protectedRoute';
import MisPeticiones from './components/misPeticiones/misPeticiones';
import MisTutelas from './components/misTutelas/misTutelas';
import RegistroMascota from './components/registroMascota/registroMascota';
import httpService from './utils/httpService';
import MisPeticionesRefugio from './components/misPeticionesRefugio/misPeticionesRefugio';
import MisTutelasRefugio from './components/misTutelasRefugio/misTutelasRefugio';
import AnuncioRefugio from './components/mascotaRefugio/mascotaRefugio';
import Usuario from './components/usuario/usuario';

function App() {
    return (
        <Router>
            <div>
                {httpService.isRefugioRole() ? <HeaderRefugio></HeaderRefugio> : <Header />}
                <main>
                    <Routes>
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<SignUp />} />
                        <Route path="/signup-refugio" element={<SignUpRefugio />} />

                        <Route exact path='/' element={<ProtectedRoute />}>
                            <Route exact path='/' element={<Mascotas />} />
                        </Route>

                        <Route exact path='/refugios' element={<ProtectedRoute />}>
                            <Route exact path='/refugios' element={<Refugios />} />
                        </Route>
                        <Route exact path='/busqueda' element={<ProtectedRoute />}>
                            <Route exact path='/busqueda' element={<Busqueda />} />
                        </Route>
                        <Route exact path='/anuncio/:id' element={<ProtectedRoute />}>
                            {httpService.isRefugioRole() ? <Route exact path='/anuncio/:id' element={<AnuncioRefugio />} /> :
                                <Route exact path='/anuncio/:id' element={<Anuncio />} />}
                        </Route>
                        <Route exact path='/refugio/:id' element={<ProtectedRoute />}>
                            <Route exact path='/refugio/:id' element={<Refugio />} />
                        </Route>
                        <Route exact path='/perfil' element={<ProtectedRoute />}>
                            {httpService.isRefugioRole() ? <Route exact path='/perfil' element={<PerfilRefugio />} /> :
                                <Route exact path='/perfil' element={<Perfil />} />}
                        </Route>
                        <Route exact path='/favoritas' element={<ProtectedRoute />}>
                            <Route exact path='/favoritas' element={<MisMascotas />} />
                        </Route>
                        <Route exact path='/peticiones' element={<ProtectedRoute />}>
                            {httpService.isRefugioRole() ? <Route exact path='/peticiones' element={<MisPeticionesRefugio />} /> :
                                <Route exact path='/peticiones' element={<MisPeticiones />} />}
                        </Route>
                        <Route exact path='/tutelas' element={<ProtectedRoute />}>
                            {httpService.isRefugioRole() ? <Route exact path='/tutelas' element={<MisTutelasRefugio />} /> :
                                <Route exact path='/tutelas' element={<MisTutelas />} />}

                        </Route>
                        <Route exact path='/registrar-mascota' element={<ProtectedRoute />}>
                            {httpService.isRefugioRole() ?
                                <Route exact path='/registrar-mascota' element={<RegistroMascota />} /> :
                                <Route path="*" element={<NoMatch />} />}
                        </Route>

                        <Route exact path='/usuario/:id' element={<ProtectedRoute />}>
                            {httpService.isRefugioRole() ?
                                <Route exact path='/usuario/:id' element={<Usuario />} /> :
                                <Route path="*" element={<NoMatch />} />}
                        </Route>
                        <Route path="*" element={<NoMatch />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}

function NoMatch() {
    return (
        <div style={{ padding: 50 }}>
            <h2>Esta página no existe <i className="fa-solid fa-exclamation fa-sm"></i></h2>
        </div>
    );
}

export default App;
