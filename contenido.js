// Situations: each version has d (dialogue), f (key phrases), t (traps)
const S=[
{n:"Comida, tiendas y cafés",v:[
{d:[["Buongiorno, vorrei un cappuccino, per favore.","Buenos días, querría un capuchino, por favor."],["Certo. Qualcosa da mangiare?","Claro. ¿Algo de comer?"],["Sì, un cornetto. Quanto pago?","Sí, un cruasán. ¿Cuánto es?"],["Sono tre euro.","Son tres euros."]],
f:[["Vorrei…","Querría…"],["Per favore","Por favor"],["Quanto costa?","¿Cuánto cuesta?"],["Il conto, per favore.","La cuenta, por favor."]],
t:[["burro","Es «mantequilla», no «burro»."],["caldo","Es «caliente», no «caldo» (brodo)."]]},
{d:[["Ciao! Mi fai un cappuccio?","¡Hola! ¿Me pones un capuchino?"],["Arrivo! Mangi qualcosa?","¡Marchando! ¿Comes algo?"],["Dai, una brioche. Quant’è?","Venga, un bollo. ¿Cuánto es?"],["Tre euro.","Tres euros."]],
f:[["Mi fai…?","¿Me pones…?"],["Quant’è?","¿Cuánto es?"],["Sono a posto.","Ya está, nada más."],["Dai!","¡Venga!"]],
t:[["cappuccio","Forma corta de «cappuccino», no una capucha aquí."],["brioche","En el norte se usa mucho para el cruasán."]]}]},
{n:"Amigos y familia",v:[
{d:[["Ciao Marta, come stai?","Hola Marta, ¿cómo estás?"],["Bene, grazie. E tua madre?","Bien, gracias. ¿Y tu madre?"],["Sta bene. Vieni a cena sabato?","Está bien. ¿Vienes a cenar el sábado?"],["Volentieri, grazie.","Con mucho gusto, gracias."]],
f:[["Come stai?","¿Cómo estás?"],["Ti presento mia madre.","Te presento a mi madre."],["Volentieri.","Con mucho gusto."],["A presto!","¡Hasta pronto!"]],
t:[["guardare","Es «mirar», no «guardar» (conservare)."],["subito","Es «enseguida», no «súbitamente»."]]},
{d:[["Ehi Marta, come va?","Ey Marta, ¿qué tal?"],["Tutto a posto! Tua mamma?","¡Todo bien! ¿Y tu mamá?"],["Alla grande. Sabato vieni a cena da noi?","Genial. ¿El sábado vienes a cenar a casa?"],["Ci sto!","¡Me apunto!"]],
f:[["Come va?","¿Qué tal?"],["Ci sto!","¡Me apunto!"],["Figurati.","No hay de qué."],["Ci sentiamo!","¡Hablamos!"]],
t:[["alla grande","Significa «genial», no habla de tamaño."],["ci sentiamo","«Hablamos», no «nos sentimos»."]]}]},
{n:"Viajes y direcciones",v:[
{d:[["Scusi, dov’è la stazione?","Perdone, ¿dónde está la estación?"],["Vada dritto e poi giri a sinistra.","Siga recto y luego gire a la izquierda."],["È lontana?","¿Está lejos?"],["No, cinque minuti a piedi.","No, cinco minutos andando."]],
f:[["Dov’è…?","¿Dónde está…?"],["A destra, a sinistra","A la derecha, a la izquierda"],["Un biglietto per Roma.","Un billete para Roma."],["A che ora parte?","¿A qué hora sale?"]],
t:[["salire","Es «subir», no «salir» (uscire)."],["largo","Es «ancho», no «largo» (lungo)."]]},
{d:[["Scusa, sai dov’è la stazione?","Perdona, ¿sabes dónde está la estación?"],["Guarda, vai dritto e giri a sinistra.","Mira, vas recto y giras a la izquierda."],["È tanto lontana?","¿Está muy lejos?"],["Macché, cinque minuti e ci sei.","Qué va, en cinco minutos estás."]],
f:[["Sai dov’è…?","¿Sabes dónde está…?"],["Macché!","¡Qué va!"],["Ci sei quasi.","Ya casi estás."],["Mi sono perso / persa.","Me he perdido."]],
t:[["guarda","Como «mira», para empezar a explicar."],["ci sei","Aquí es «llegas», «ya estás allí»."]]}]}];
// Reading texts: add new ones at the TOP
const L=[
{n:"La mia mattina",it:"Mi sveglio alle sette. Faccio colazione con caffè e biscotti. Poi esco e prendo l’autobus.",es:"Me despierto a las siete. Desayuno café y galletas. Luego salgo y cojo el autobús.",k:[["mi sveglio","me despierto"],["faccio colazione","desayuno"],["esco","salgo"]]},
{n:"La domenica",it:"La domenica pranzo con la mia famiglia. Mia madre prepara la pasta. Dopo facciamo una passeggiata.",es:"Los domingos como con mi familia. Mi madre prepara pasta. Después damos un paseo.",k:[["pranzo","como (al mediodía)"],["prepara","prepara"],["una passeggiata","un paseo"]]}];

// Lo básico. f = [italiano, español]; q = [pregunta, correcta, mala, mala]
const B=[
{n:"Pronombres",nota:"Como en español, el pronombre se suele omitir. «Lei» con mayúscula es «usted».",
f:[["io","yo"],["tu","tú"],["lui","él"],["lei","ella / usted"],["noi","nosotros"],["voi","vosotros / ustedes"],["loro","ellos / ellas"]],
q:[["¿Cómo se dice «yo»?","io","tu","lui"],["«noi» significa…","nosotros","vosotros","no"],["Para tratar de usted a alguien usas…","Lei","Tu","Voi"],["«loro» significa…","ellos","un loro","vosotros"]]},
{n:"Essere (ser y estar)",nota:"«Essere» sirve casi siempre para ser y estar. Para «¿cómo estás?» se usa «stare»: come stai?",
f:[["io sono","yo soy / estoy"],["tu sei","tú eres / estás"],["lui è, lei è","él es, ella es"],["noi siamo","nosotros somos"],["voi siete","vosotros sois"],["loro sono","ellos son"]],
q:[["Io ___ spagnolo.","sono","sei","è"],["Tu ___ stanca?","sei","siete","sono"],["Mia madre ___ a casa.","è","e","sei"],["Noi ___ di Alicante.","siamo","siete","sono"],["Voi ___ pronti?","siete","sei","siamo"]]},
{n:"Avere (tener)",nota:"La «h» no suena. La edad, el hambre y la sed van con «avere», como en español con «tener».",
f:[["io ho","yo tengo"],["tu hai","tú tienes"],["lui ha, lei ha","él tiene, ella tiene"],["noi abbiamo","nosotros tenemos"],["voi avete","vosotros tenéis"],["loro hanno","ellos tienen"]],
q:[["Io ___ fame.","ho","sono","ha"],["Tu ___ un cane?","hai","ha","ho"],["Noi ___ sete.","abbiamo","avete","siamo"],["Loro ___ due figli.","hanno","anno","ha"]]},
{n:"Artículos",nota:"«lo» y «gli» van delante de z, de s + consonante y de algunos otros grupos. «gli» también va delante de vocal.",
f:[["il libro","el libro"],["lo zaino","la mochila"],["la casa","la casa"],["l’acqua","el agua"],["i libri","los libros"],["gli amici","los amigos"],["le case","las casas"]],
q:[["___ ragazzo","il","lo","la"],["___ studente","lo","il","la"],["___ amici","gli","i","le"],["___ pizze","le","la","i"]]},
{n:"Palabras más comunes",nota:"Saludos y palabras para sobrevivir el primer día.",
f:[["ciao","hola / adiós"],["buongiorno","buenos días"],["grazie","gracias"],["prego","de nada"],["sì, no","sí, no"],["scusa","perdona"],["oggi","hoy"],["domani","mañana"],["ieri","ayer"],["acqua","agua"],["casa","casa"],["mangiare","comer"],["andare","ir"],["fare","hacer"],["volere","querer"]],
q:[["«prego» significa…","de nada","pregunto","rezo"],["¿Cómo se dice «mañana» (el día siguiente)?","domani","oggi","ieri"],["«mangiare» significa…","comer","manchar","mandar"],["«fare» significa…","hacer","faro","ir"]]},
{n:"Números y preguntas",nota:"Con estas palabras ya puedes preguntar casi todo.",
f:[["uno, due, tre, quattro, cinque","1, 2, 3, 4, 5"],["sei, sette, otto, nove, dieci","6, 7, 8, 9, 10"],["chi?","¿quién?"],["che cosa?","¿qué?"],["dove?","¿dónde?"],["quando?","¿cuándo?"],["perché?","¿por qué? / porque"],["quanto?","¿cuánto?"]],
q:[["«sette» es…","7","6","8"],["¿Cómo se dice «cuatro»?","quattro","cuatro","cinque"],["«dove?» significa…","¿dónde?","¿de quién?","¿cuándo?"],["«chi?» significa…","¿quién?","¿qué?","¿sí?"]]}];
