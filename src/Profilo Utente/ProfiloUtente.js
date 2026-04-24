
import React from 'react'
import { Row, Col } from 'react-bootstrap';
import { utenti } from './ListaUtenti';

// Componente ProfiloUtente
const ProfiloUtente = () => {
    // Array di utenti
    const mostraDettagli = (utente) => {
        alert(`DETTAGLI:\nNome: ${utente.nome}\nCognome: ${utente.cognome}\nEmail: ${utente.email}`);
    };


    // Questa funzione serve per creare le righe
    // Creo una funzione anonima che prende l'array utenti e inizializza una variabili righe = 3
    const creaRighe = (utenti, riga = 3) => {
    
        // Inzializzo array vuoto che uso per accumulare le righe
    const righe = [];

    /* Itero sulle righe:
        let i = 0 → Inzializzo variabile i = 0
        i indica il primo indice dell'array

        i<utenti.length → se i è minore della lunghezza dell'array utenti
        i+=riga → aggiorno il valore di i sommandolo con il valore di riga
    */
    for (let i = 0; i < utenti.length; i += riga) {

            /* Il metodo slice() accetta due valori start, end: 
                Quindi prende una porzione dell'array righe dal valore iniziale (incluso) 
                fino al valore finale (escluso)
                Quindi utenti.slice(i,i += riga) → prende i prossimi utenti a partire dal valore 1 di i.
            
            Il metodo push():
                Inserisce una sottosezione appena ottenuta all'interno dell'array righe.
                Dopo il primo ciclo, il primo indice di righe conterrà i primi 3 utenti,
                mentre al secondo indice i successivi 3, e così via.
            */
            righe.push(utenti.slice(i, i + riga));
        }
    return righe;
    };
    const perRiga = creaRighe(utenti)

    return (
        <div></div>
    );
}



export default ProfiloUtente