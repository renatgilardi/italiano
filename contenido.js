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
