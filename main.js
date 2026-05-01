// Selfwork Operatori 4

// Crea due variabili, una che contiene il numero totale dei gatti e una che contiene il numero
//  dei gatti in fila. Scrivi quindi un programma che calcoli: 
// Il numero di file risultanti 
// il numero di gatti mancanti per completare una nuova fila
// quanti gatti rimangono fuori
// In seguito, stampa in console la frase “Ci sono X file di gatti e ne mancano Y 
// per una nuova fila, con un avanzo di Z” 


// inizio

// 1-DEFINISCO LE VARIABILI 
//2. gatti in totale
 const toTgatti= 44;

 // 3.gatti ad ogni fila
  const gattiFila= 11 ;

 //POSSO ANCHE GIA' VEDERE A CONSOLE IL RISULTATO
//  console.log();
 //CALCOLO, NUMERO DI FILE (prima richiesta)

 let numeroFile = Math.floor(toTgatti / gattiFila);

//CALCOLO- OPERO, L'OPERAZIONE. PER QUANTI NE RIMANGONO DA OGNI DI FILA; 
// e : QUANTI FUORI ???

//OPERAZIONE (A)
let operazionePerResto = toTgatti % gattiFila;

// OPERAZIONE SAPERE MANCANTI FILE PER DFARNE 1 ALTRA (B)
let gattiMancanti = gattiFila - operazionePerResto;


// OUTPUT
//risultano gatti in ogni fila:

console.log(` Ci sono ${numeroFile} file di gatti, Ne mancherebbero: ${gattiMancanti} per formare una nuova fila.  restano in fila: ${operazionePerResto}  ; `);



// INIZIO 


const gattiTotale = 16;
const gattiInFila = 8;
  // quante file ?

  const file = Math.floor(gattiTotale / gattiInFila);
  //gatti restano fuori
  const fuoriRimasti = gattiTotale % gattiInFila;
  //gatti che mancan a fare nuova fila
const mancanti= gattiInFila - fuoriRimasti;



console.log(`Ci sono ${file} file di gatti, ne restano fuori ${fuoriRimasti}, e ne servirebbero ${mancanti} per fare un'altra fila`);

