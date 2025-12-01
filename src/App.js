import logo from './logo.svg';
import './App.css';
import Components from './Components';
import { anagrafica } from './components/dati/dati';
import Tabellina from './Esercizi/tabellina';
import Contatore from './Esercizi/Contatore1';
import CleanUp from './Esercizi/CleanUp';
import Clock from './Esercizi/Clock';
import Form from './Esercizi/Form';
import ProfiloUtente from './Profilo Utente/ProfiloUtente';
import Saluto from './components/Saluto';
// function getDate(date){
// 	return  date.toLocaleDateString()+" "+date.toLocaleTimeString();
// }
function App(){
let nome = "Marco"
return (
	<div className="App">
	<h1>Prima App React {nome}</h1>
	<Components>pippo</Components>
	<Clock timezone ="1" country = "Italia"></Clock>
	<Clock timezone ="2" country = "USA"></Clock>
	{/* <h2>
	{new Date().toLocalDateString()+" "+new Date().toLocaleTimeString}
	</h2>
	<h3>{getDate(new Date())}</h3>
	
	<h3>{getDate(new Date())}</h3>
	
	<h3>{getDate(new Date())}</h3> */}
	<CleanUp></CleanUp>
	<Tabellina n={3} />
			<Contatore />
		
	<Form></Form>
	
	<Saluto/>
	{/* Richiamo il componente figlio */}
	<ProfiloUtente/>

	</div>
);
}



export default App;


