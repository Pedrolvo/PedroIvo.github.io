import './App.css';
import Header from "./components/header/header";
import AntesEdepois from "./components/antesEdepois/antesEdepois";
import ConsultoriaOnline from "./components/consultoriaOnline/consultoriaOnline";
import ConsultoriaPresencial from "./components/consultoriaPresencial/consultoriaPresencial";
import Cursos from "./components/cursos/cursos";
import Aplicativo from "./components/aplicativo/aplicativo";
import Feedback from "./components/feedback/feedback";
import Parcerias from "./components/parcerias/parceria";


function App() {

  return (
    <div>
     <Header/>
     <AntesEdepois/>
     <ConsultoriaOnline/>
     <ConsultoriaPresencial/>
     <Cursos/>
     <Aplicativo/>
     <Feedback/>
     <Parcerias/>
    </div>
  )
}

export default App
