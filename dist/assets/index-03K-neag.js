(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&n(c)}).observe(document,{childList:!0,subtree:!0});function t(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(a){if(a.ep)return;a.ep=!0;const i=t(a);fetch(a.href,i)}})();const ae=[{id:"inspiracion",label:"Inspiración",category:"primary",sort_order:1},{id:"introspeccion",label:"Introspección",category:"primary",sort_order:2},{id:"melancolia",label:"Melancolía",category:"primary",sort_order:3},{id:"disciplina",label:"Disciplina",category:"primary",sort_order:4},{id:"esperanza",label:"Esperanza",category:"primary",sort_order:5},{id:"amor",label:"Amor",category:"primary",sort_order:6},{id:"tristeza",label:"Tristeza",category:"advanced",sort_order:7},{id:"euforia",label:"Euforia",category:"advanced",sort_order:8},{id:"nostalgia",label:"Nostalgia",category:"advanced",sort_order:9},{id:"rabia",label:"Rabia",category:"advanced",sort_order:10},{id:"alegria",label:"Alegría",category:"advanced",sort_order:11}],ne=JSON.parse(`[{"text":"La verdadera patria del hombre es la infancia.","author":"Rainer Maria Rilke","source":"Cartas a un joven poeta","genre":"cite","emotions":["introspeccion","nostalgia"]},{"text":"Uno no es lo que es por lo que escribe, sino por lo que ha leído.","author":"Jorge Luis Borges","source":"Entrevistas","genre":"cite","emotions":["disciplina","introspeccion"]},{"text":"No hay ningún viento favorable para el que no sabe a qué puerto se dirige.","author":"Arthur Schopenhauer","source":null,"genre":"cite","emotions":["disciplina","inspiracion"]},{"text":"He cometido el peor pecado que uno puede cometer: no he sido feliz.","author":"Jorge Luis Borges","source":"El remordimiento","genre":"poem","emotions":["melancolia","introspeccion"]},{"text":"Me acostumbré a guardar para los míos la fiesta y para mí los funerales.","author":"Alfonsina Storni","source":null,"genre":"poem","emotions":["tristeza","melancolia"]},{"text":"Puedo escribir los versos más tristes esta noche. Escribir, por ejemplo: La noche está estrellada, y tiritan, azules, los astros, a lo lejos.","author":"Pablo Neruda","source":"Veinte poemas de amor y una canción desesperada","genre":"poem","emotions":["melancolia","amor","tristeza"]},{"text":"El mundo se divide en tres clases de personas: las que no se mueven, las que deberían moverse y las que se mueven.","author":"Benjamin Franklin","source":null,"genre":"cite","emotions":["disciplina","inspiracion"]},{"text":"No existe un camino hacia la felicidad. La felicidad es el camino.","author":"Thich Nhat Hanh","source":null,"genre":"cite","emotions":["esperanza","inspiracion"]},{"text":"Que nada nos defina, que nada nos sujete, que la libertad sea nuestra propia sustancia.","author":"Simone de Beauvoir","source":null,"genre":"cite","emotions":["inspiracion","euforia"]},{"text":"Hay derrotas que tienen más dignidad que la victoria.","author":"Jorge Luis Borges","source":null,"genre":"cite","emotions":["disciplina","introspeccion"]},{"text":"Todo lo que necesitas ya está dentro de ti; solo tienes que tranquilizarte lo suficiente para escucharlo.","author":null,"source":null,"genre":"cite","emotions":["introspeccion","esperanza"]},{"text":"Vivir no es solamente existir, sino existir y crear, saber gozar y sufrir y no dormir sin soñar.","author":"Gregorio Marañón","source":null,"genre":"cite","emotions":["inspiracion","euforia"]},{"text":"La soledad es muy hermosa... cuando se tiene alguien a quien decírselo.","author":"Gustavo Adolfo Bécquer","source":null,"genre":"cite","emotions":["melancolia","amor"]},{"text":"Siempre parece imposible hasta que se hace.","author":"Nelson Mandela","source":null,"genre":"cite","emotions":["disciplina","esperanza"]},{"text":"El amor es tan corto y es tan largo el olvido.","author":"Pablo Neruda","source":"Veinte poemas de amor y una canción desesperada","genre":"poem","emotions":["amor","melancolia","nostalgia"]},{"text":"No llores porque ya se terminó, sonríe porque sucedió.","author":"Gabriel García Márquez","source":null,"genre":"cite","emotions":["nostalgia","alegria"]},{"text":"El dolor de ayer es la fuerza de hoy.","author":"Paulo Coelho","source":null,"genre":"cite","emotions":["disciplina","esperanza"]},{"text":"Lo esencial es invisible a los ojos.","author":"Antoine de Saint-Exupéry","source":"El Principito","genre":"cite","emotions":["introspeccion","amor"]},{"text":"La vida no es la que uno vivió, sino la que uno recuerda y cómo la recuerda para contarla.","author":"Gabriel García Márquez","source":"Vivir para contarla","genre":"cite","emotions":["nostalgia","introspeccion"]},{"text":"Caminante, no hay camino, se hace camino al andar.","author":"Antonio Machado","source":"Campos de Castilla","genre":"poem","emotions":["inspiracion","esperanza"]},{"text":"Hay quienes no pueden imaginar un mundo sin pájaros; hay quienes no pueden imaginar un mundo sin agua; en lo que a mí se refiere, soy incapaz de imaginar un mundo sin libros.","author":"Jorge Luis Borges","source":null,"genre":"cite","emotions":["introspeccion","inspiracion"]},{"text":"Tuve que aprender a reducir mis velas y caminar como si fuera la primera vez, descalza y pequeña.","author":"Alejandra Pizarnik","source":"Diarios","genre":"paragraph","emotions":["introspeccion","melancolia"]},{"text":"Amar a alguien es decirle: tú no morirás.","author":"Gabriel Marcel","source":null,"genre":"cite","emotions":["amor","esperanza"]},{"text":"No te rindas, aún estás a tiempo de alcanzar y comenzar de nuevo, aceptar tus sombras, enterrar tus miedos, liberar el lastre, retomar el vuelo.","author":"Mario Benedetti","source":"No te rindas","genre":"poem","emotions":["esperanza","disciplina","inspiracion"]},{"text":"Cuando me amé de verdad, comprendí que en cualquier circunstancia yo estaba en el lugar correcto, en la hora correcta y en el momento exacto.","author":"Charles Chaplin","source":null,"genre":"cite","emotions":["introspeccion","amor"]},{"text":"Queda prohibido no sonreír a los problemas, no luchar por lo que quieres, abandonarlo todo por miedo, no convertir en realidad tus sueños.","author":"Pablo Neruda","source":null,"genre":"poem","emotions":["inspiracion","disciplina","euforia"]},{"text":"Si no conozco una cosa, la investigaré.","author":"Louis Pasteur","source":null,"genre":"cite","emotions":["disciplina"]},{"text":"Nunca te detengas con la primera idea, de la misma manera que un cirujano no comienza a operar con el primer instrumento.","author":null,"source":null,"genre":"cite","emotions":["disciplina","introspeccion"]},{"text":"Tú me perteneces como el amanecer pertenece al horizonte.","author":null,"source":null,"genre":"poem","emotions":["amor","euforia"]},{"text":"La tinta del escritor es más sagrada que la sangre del mártir.","author":null,"source":"Proverbio árabe","genre":"cite","emotions":["disciplina","inspiracion"]},{"text":"El que lee mucho y anda mucho, ve mucho y sabe mucho.","author":"Miguel de Cervantes","source":"Don Quijote de la Mancha","genre":"cite","emotions":["disciplina","inspiracion"]},{"text":"Hay libros breves que, para entenderlos como se merecen, hace falta una vida muy larga.","author":"Francisco de Quevedo","source":null,"genre":"cite","emotions":["introspeccion","disciplina"]},{"text":"La melancolía es la felicidad de estar triste.","author":"Victor Hugo","source":null,"genre":"cite","emotions":["melancolia","introspeccion"]},{"text":"Si me preguntan qué cosa vine a hacer en este mundo, yo, artista, les responderé: estoy aquí para vivir en voz alta.","author":"Émile Zola","source":null,"genre":"cite","emotions":["euforia","inspiracion"]},{"text":"Quisiera hacer contigo lo que la primavera hace con los cerezos.","author":"Pablo Neruda","source":"Veinte poemas de amor y una canción desesperada","genre":"poem","emotions":["amor","euforia"]},{"text":"Uno aprende a amar cuando conoce la imperfección, no la perfección.","author":null,"source":null,"genre":"cite","emotions":["amor","introspeccion"]},{"text":"Despierto para encontrar a los demás todavía dormidos.","author":"Leonardo da Vinci","source":"Cuadernos","genre":"cite","emotions":["disciplina","introspeccion"]},{"text":"Y sin embargo se mueve.","author":"Galileo Galilei","source":null,"genre":"cite","emotions":["rabia","disciplina"]},{"text":"Y yo me iré. Y se quedarán los pájaros cantando.","author":"Juan Ramón Jiménez","source":"Diario de un poeta recién casado","genre":"poem","emotions":["melancolia","nostalgia"]},{"text":"La existencia precede a la esencia.","author":"Jean-Paul Sartre","source":"El existencialismo es un humanismo","genre":"cite","emotions":["introspeccion","disciplina"]},{"text":"No se ve bien sino con el corazón. Lo esencial es invisible a los ojos.","author":"Antoine de Saint-Exupéry","source":"El Principito","genre":"cite","emotions":["amor","introspeccion"]},{"text":"Prefiero morir de pie que vivir siempre arrodillado.","author":"Emiliano Zapata","source":null,"genre":"cite","emotions":["rabia","disciplina","inspiracion"]},{"text":"Es tan corto el amor y es tan largo el olvido.","author":"Pablo Neruda","source":null,"genre":"poem","emotions":["tristeza","amor"]},{"text":"Si la vida te da limones, pide sal y tequila.","author":null,"source":null,"genre":"cite","emotions":["alegria","euforia"]},{"text":"Te quiero como se quieren ciertas cosas oscuras, secretamente, entre la sombra y el alma.","author":"Pablo Neruda","source":"Cien sonetos de amor","genre":"poem","emotions":["amor","melancolia"]},{"text":"Conócete a ti mismo.","author":"Sócrates","source":null,"genre":"cite","emotions":["introspeccion","disciplina"]},{"text":"El secreto de la existencia no consiste solamente en vivir, sino en saber para qué se vive.","author":"Fiódor Dostoyevski","source":"Los hermanos Karamázov","genre":"cite","emotions":["introspeccion","esperanza"]},{"text":"Cuando una puerta se cierra, otra se abre; pero a menudo nos quedamos mirando tanto tiempo y con tanto pesar la puerta cerrada que no vemos la que se ha abierto para nosotros.","author":"Alexander Graham Bell","source":null,"genre":"cite","emotions":["esperanza","introspeccion"]},{"text":"No te aferres a nada, porque todo lo que se aferra, se pierde.","author":null,"source":null,"genre":"cite","emotions":["introspeccion","melancolia"]},{"text":"El hombre que mueve montañas comienza cargando pequeñas piedras.","author":"Confucio","source":null,"genre":"cite","emotions":["disciplina","esperanza"]},{"text":"Donde hay un sueño, hay un camino.","author":null,"source":null,"genre":"cite","emotions":["esperanza","inspiracion"]},{"text":"No hay nada como volver a un lugar que no ha cambiado para darte cuenta de cuánto has cambiado tú.","author":"Nelson Mandela","source":null,"genre":"cite","emotions":["nostalgia","introspeccion"]},{"text":"La esperanza es el sueño del hombre despierto.","author":"Aristóteles","source":null,"genre":"cite","emotions":["esperanza","inspiracion"]},{"text":"En el medio de la dificultad reside la oportunidad.","author":"Albert Einstein","source":null,"genre":"cite","emotions":["esperanza","disciplina"]},{"text":"La alegría está en la lucha, en el esfuerzo, en el sufrimiento que supone la lucha, y no en la victoria misma.","author":"Mahatma Gandhi","source":null,"genre":"cite","emotions":["disciplina","alegria"]},{"text":"Soy la dueña de mis silencios y la esclava de mis palabras.","author":"Teresa de Ávila","source":null,"genre":"cite","emotions":["introspeccion","disciplina"]},{"text":"Cambia tus pensamientos y cambiarás tu mundo.","author":"Norman Vincent Peale","source":null,"genre":"cite","emotions":["inspiracion","esperanza"]},{"text":"A veces, lo más valiente que puedes hacer es admitir que necesitas ayuda.","author":null,"source":null,"genre":"cite","emotions":["introspeccion","tristeza"]},{"text":"Después de la tormenta viene la calma y después de la calma, la tormenta.","author":null,"source":"Dicho popular","genre":"cite","emotions":["esperanza","melancolia"]},{"text":"Ama y haz lo que quieras.","author":"San Agustín","source":null,"genre":"cite","emotions":["amor","inspiracion"]},{"text":"Lo que hoy es triste, algún día será hermoso de recordar.","author":null,"source":null,"genre":"cite","emotions":["nostalgia","esperanza"]},{"text":"El hombre no vive de otra cosa que de esperanza.","author":"Stefan Zweig","source":null,"genre":"cite","emotions":["esperanza"]},{"text":"Los libros son la puerta a mundos que no existen y a los que necesitamos ir.","author":null,"source":null,"genre":"cite","emotions":["inspiracion","introspeccion"]},{"text":"El verdadero viaje de descubrimiento no consiste en buscar nuevos paisajes, sino en tener nuevos ojos.","author":"Marcel Proust","source":"En busca del tiempo perdido","genre":"cite","emotions":["introspeccion","inspiracion"]},{"text":"Solo sé que no sé nada.","author":"Sócrates","source":null,"genre":"cite","emotions":["introspeccion","disciplina"]},{"text":"Todas las familias felices se parecen; cada familia infeliz lo es a su manera.","author":"León Tolstói","source":"Anna Karénina","genre":"paragraph","emotions":["introspeccion","melancolia"]},{"text":"La vida es lo que pasa mientras estás ocupado haciendo otros planes.","author":"John Lennon","source":null,"genre":"cite","emotions":["introspeccion","nostalgia"]},{"text":"Cada uno de nosotros tiene un incendio en el corazón; no dejes que nadie lo apague.","author":null,"source":null,"genre":"cite","emotions":["inspiracion","rabia"]},{"text":"Tu tiempo es limitado. No lo desperdicies viviendo la vida de otro.","author":"Steve Jobs","source":"Discurso en Stanford","genre":"cite","emotions":["disciplina","inspiracion"]},{"text":"Elige un trabajo que te guste y no tendrás que trabajar ni un día de tu vida.","author":"Confucio","source":null,"genre":"cite","emotions":["inspiracion","alegria"]},{"text":"La muerte no es nada, pero vivir vencido y sin gloria es morir cada día.","author":"Napoleón Bonaparte","source":null,"genre":"cite","emotions":["disciplina","rabia"]},{"text":"Si tus sueños no te dan miedo, es que no estás soñando lo suficiente.","author":null,"source":null,"genre":"cite","emotions":["inspiracion","euforia"]},{"text":"Todo pasa y todo queda, pero lo nuestro es pasar, pasar haciendo caminos, caminos sobre la mar.","author":"Antonio Machado","source":"Campos de Castilla","genre":"poem","emotions":["nostalgia","melancolia","esperanza"]},{"text":"La distancia más grande no es la que separa dos ciudades, sino la que separa a dos personas sentadas frente a frente.","author":null,"source":null,"genre":"cite","emotions":["tristeza","melancolia"]},{"text":"Me gustan las personas que necesitan más de una vida para ser contadas.","author":null,"source":null,"genre":"cite","emotions":["inspiracion","introspeccion"]},{"text":"Hay que ser duros pero jamás endurecerse.","author":"Ernesto Guevara","source":null,"genre":"cite","emotions":["disciplina","rabia"]},{"text":"No es la especie más fuerte la que sobrevive, ni la más inteligente, sino la que mejor se adapta al cambio.","author":"Charles Darwin","source":null,"genre":"cite","emotions":["disciplina","esperanza"]},{"text":"Ser o no ser, esa es la cuestión.","author":"William Shakespeare","source":"Hamlet","genre":"cite","emotions":["introspeccion","melancolia"]},{"text":"Si puedo impedirle a un corazón que se rompa, no habré vivido en vano.","author":"Emily Dickinson","source":null,"genre":"poem","emotions":["amor","esperanza"]},{"text":"Soy el amo de mi destino, soy el capitán de mi alma.","author":"William Ernest Henley","source":"Invictus","genre":"poem","emotions":["disciplina","inspiracion","rabia"]},{"text":"La vida es demasiado importante como para tomarla en serio.","author":"Oscar Wilde","source":null,"genre":"cite","emotions":["alegria","introspeccion"]},{"text":"Las cosas más bellas del mundo no se pueden ver ni tocar, se sienten con el corazón.","author":"Antoine de Saint-Exupéry","source":"El Principito","genre":"cite","emotions":["amor","introspeccion"]},{"text":"Quien no ha sufrido lo que yo, que no me aconseje.","author":null,"source":"Proverbio africano","genre":"cite","emotions":["rabia","tristeza"]},{"text":"La poesía es un acto de paz. La paz va haciendo al poeta como la harina al pan.","author":"Pablo Neruda","source":null,"genre":"cite","emotions":["introspeccion","inspiracion"]},{"text":"Tal vez la tristeza más triste sea la que no se puede explicar con palabras.","author":null,"source":null,"genre":"cite","emotions":["tristeza","melancolia"]},{"text":"Mientras no se demuestre que el intelecto humano es dañino, hay que seguir pensando.","author":"Umberto Eco","source":null,"genre":"cite","emotions":["disciplina","rabia"]},{"text":"El pasado es un prólogo.","author":"William Shakespeare","source":"La Tempestad","genre":"cite","emotions":["nostalgia","esperanza"]},{"text":"Aquello que amas sin comprender se convierte en tu destino.","author":null,"source":null,"genre":"cite","emotions":["amor","introspeccion"]},{"text":"Cuando lloras, mis lágrimas caen en mi corazón.","author":null,"source":null,"genre":"poem","emotions":["amor","tristeza"]},{"text":"La alegría no está en las cosas; está en nosotros.","author":"Richard Wagner","source":null,"genre":"cite","emotions":["alegria","introspeccion"]},{"text":"Es mejor encender una vela que maldecir la oscuridad.","author":null,"source":"Proverbio chino","genre":"cite","emotions":["esperanza","disciplina"]},{"text":"Muchos años después, frente al pelotón de fusilamiento, el coronel Aureliano Buendía había de recordar aquella tarde remota en que su padre lo llevó a conocer el hielo.","author":"Gabriel García Márquez","source":"Cien años de soledad","genre":"paragraph","emotions":["nostalgia","melancolia"]},{"text":"El que no tiene memoria, se hace una de papel.","author":"Gabriel García Márquez","source":"Cien años de soledad","genre":"cite","emotions":["nostalgia","introspeccion"]},{"text":"Si no hubiera invierno, la primavera no sería tan agradable.","author":"Anne Bradstreet","source":null,"genre":"cite","emotions":["esperanza","alegria"]},{"text":"El talento es un don que se concede; ser inteligente es un placer que se disfruta.","author":null,"source":null,"genre":"cite","emotions":["introspeccion","alegria"]},{"text":"Le pedí a Dios un centavo y me dio la luna.","author":null,"source":null,"genre":"cite","emotions":["euforia","esperanza"]},{"text":"Nada muere mientras vive en la memoria de alguien.","author":null,"source":null,"genre":"cite","emotions":["nostalgia","amor"]},{"text":"Dentro de veinte años estarás más decepcionado por las cosas que no hiciste que por las que hiciste.","author":"Mark Twain","source":null,"genre":"cite","emotions":["disciplina","inspiracion"]},{"text":"Se vive solamente una vez, pero si vives bien, una vez basta.","author":"Mae West","source":null,"genre":"cite","emotions":["euforia","alegria"]},{"text":"La nostalgia es una grieta por donde nos suena el alma.","author":null,"source":null,"genre":"cite","emotions":["nostalgia","melancolia"]},{"text":"Me dueles como un cuchillo suave que me parte y me deja viva.","author":null,"source":null,"genre":"poem","emotions":["amor","tristeza"]},{"text":"No existe nada bueno ni malo; es el pensamiento humano el que lo hace aparecer así.","author":"William Shakespeare","source":"Hamlet","genre":"cite","emotions":["introspeccion","disciplina"]},{"text":"Lo que no te mata, te hace más fuerte.","author":"Friedrich Nietzsche","source":null,"genre":"cite","emotions":["disciplina","rabia"]},{"text":"No todas las personas que deambulan están perdidas.","author":"J.R.R. Tolkien","source":"El Señor de los Anillos","genre":"cite","emotions":["introspeccion","inspiracion"]},{"text":"Leer bien es uno de los grandes placeres que puede proporcionar la soledad.","author":"Harold Bloom","source":"Cómo leer y por qué","genre":"cite","emotions":["introspeccion","alegria"]},{"text":"Nunca se ha escrito una página buena a la sombra de la felicidad.","author":"Fernando Pessoa","source":"Libro del desasosiego","genre":"cite","emotions":["melancolia","introspeccion"]},{"text":"Una lágrima no se seca sino con la mano de quien la provoca.","author":null,"source":null,"genre":"cite","emotions":["tristeza","amor"]},{"text":"La locura, a veces, no es otra cosa que la razón presentada bajo diferente forma.","author":"Johann Wolfgang von Goethe","source":null,"genre":"cite","emotions":["introspeccion","rabia"]},{"text":"Vive como si fueras a morir mañana. Aprende como si fueras a vivir siempre.","author":"Mahatma Gandhi","source":null,"genre":"cite","emotions":["disciplina","inspiracion"]},{"text":"El mejor momento para plantar un árbol fue hace veinte años. El segundo mejor momento es ahora.","author":null,"source":"Proverbio chino","genre":"cite","emotions":["esperanza","disciplina"]},{"text":"Somos lo que repetidamente hacemos. La excelencia, entonces, no es un acto, sino un hábito.","author":"Aristóteles","source":null,"genre":"cite","emotions":["disciplina","inspiracion"]},{"text":"El corazón tiene razones que la razón no entiende.","author":"Blaise Pascal","source":"Pensamientos","genre":"cite","emotions":["amor","introspeccion"]},{"text":"Los días más oscuros darán paso a los más brillantes, si tienes la paciencia de esperar.","author":null,"source":null,"genre":"cite","emotions":["esperanza","tristeza"]},{"text":"Leer es soñar de la mano de otro.","author":null,"source":null,"genre":"cite","emotions":["inspiracion","alegria"]},{"text":"Un libro debe ser como un pico de hielo que rompa el mar helado que tenemos dentro.","author":"Franz Kafka","source":null,"genre":"cite","emotions":["introspeccion","rabia"]},{"text":"La única forma de hacer un gran trabajo es amar lo que haces.","author":"Steve Jobs","source":null,"genre":"cite","emotions":["inspiracion","disciplina"]},{"text":"El silencio es el gran amigo que nunca traiciona.","author":"Confucio","source":null,"genre":"cite","emotions":["introspeccion","melancolia"]},{"text":"No me importa lo que piensen de mí, yo no pienso en ellos.","author":"Coco Chanel","source":null,"genre":"cite","emotions":["rabia","disciplina"]},{"text":"Cuando ya no somos capaces de cambiar una situación, nos enfrentamos al reto de cambiarnos a nosotros mismos.","author":"Viktor Frankl","source":"El hombre en busca de sentido","genre":"cite","emotions":["introspeccion","esperanza"]},{"text":"Sólo el que sabe es libre, y más libre el que más sabe.","author":"Miguel de Unamuno","source":null,"genre":"cite","emotions":["disciplina","inspiracion"]},{"text":"La felicidad depende de nosotros mismos.","author":"Aristóteles","source":null,"genre":"cite","emotions":["alegria","introspeccion"]},{"text":"Cada persona que pasa por nuestra vida es única. Siempre deja un poco de sí y se lleva un poco de nosotros.","author":"Jorge Luis Borges","source":null,"genre":"cite","emotions":["nostalgia","amor"]},{"text":"La rabia es un ácido que puede hacer más daño al recipiente donde se almacena que a lo que se derrama.","author":"Mark Twain","source":null,"genre":"cite","emotions":["rabia","introspeccion"]},{"text":"No hay enseñanza sin error y sin ensayo.","author":null,"source":null,"genre":"cite","emotions":["disciplina","esperanza"]},{"text":"Cuando el mundo nos deja sin palabras, la poesía habla por nosotros.","author":null,"source":null,"genre":"cite","emotions":["inspiracion","melancolia"]},{"text":"Sueña y serás libre de espíritu. Lucha y serás libre en vida.","author":"Ernesto Guevara","source":null,"genre":"cite","emotions":["inspiracion","rabia","euforia"]},{"text":"El hombre que lee vive mil vidas antes de morir. El que no lee vive sólo una.","author":"George R.R. Martin","source":null,"genre":"cite","emotions":["inspiracion","introspeccion"]},{"text":"Aquel que tiene un porqué para vivir, puede soportar casi cualquier cómo.","author":"Friedrich Nietzsche","source":null,"genre":"cite","emotions":["disciplina","esperanza"]},{"text":"A veces me siento como un espectador de mí mismo.","author":null,"source":null,"genre":"cite","emotions":["introspeccion","tristeza"]},{"text":"C'est la vie, decimos cuando la vida nos muerde. Pero también cuando nos besa.","author":null,"source":null,"genre":"cite","emotions":["nostalgia","alegria"]},{"text":"Yo sé de un dolor humano más fuerte que la tristeza: el no poder llorar.","author":null,"source":null,"genre":"poem","emotions":["tristeza","rabia"]},{"text":"Quiero ser tu todo o no ser nada.","author":null,"source":null,"genre":"poem","emotions":["amor","euforia"]},{"text":"La mejor venganza es vivir bien.","author":"George Herbert","source":null,"genre":"cite","emotions":["rabia","disciplina","alegria"]},{"text":"Hay que tener el caos dentro de sí para poder dar a luz a una estrella danzarina.","author":"Friedrich Nietzsche","source":"Así habló Zaratustra","genre":"cite","emotions":["inspiracion","introspeccion","euforia"]},{"text":"Todo lo que puedas imaginar es real.","author":"Pablo Picasso","source":null,"genre":"cite","emotions":["inspiracion","euforia"]},{"text":"La educación es el arma más poderosa que puedes usar para cambiar el mundo.","author":"Nelson Mandela","source":null,"genre":"cite","emotions":["inspiracion","disciplina"]},{"text":"Escribo para que el agua envenenada pueda beberse.","author":"Alejandra Pizarnik","source":null,"genre":"cite","emotions":["introspeccion","rabia"]},{"text":"Aunque la corriente nos sea adversa, hay que seguir navegando.","author":null,"source":null,"genre":"cite","emotions":["esperanza","disciplina"]},{"text":"Pienso, luego existo.","author":"René Descartes","source":"Discurso del método","genre":"cite","emotions":["introspeccion"]},{"text":"Cada instante es un milagro que nunca se repite.","author":null,"source":null,"genre":"cite","emotions":["euforia","nostalgia"]},{"text":"No se puede desatar un nudo sin saber cómo está hecho.","author":"Aristóteles","source":null,"genre":"cite","emotions":["disciplina","introspeccion"]},{"text":"La noche es más oscura justo antes del amanecer.","author":null,"source":null,"genre":"cite","emotions":["esperanza","tristeza"]},{"text":"Todas las cosas son parte de un todo, y ese todo es perfecto.","author":null,"source":null,"genre":"cite","emotions":["introspeccion","esperanza"]},{"text":"No se puede apagar con fuego un incendio.","author":null,"source":"Proverbio ruso","genre":"cite","emotions":["rabia","introspeccion"]},{"text":"Me pregunto si las estrellas se encienden para que cada uno pueda encontrar la suya.","author":"Antoine de Saint-Exupéry","source":"El Principito","genre":"cite","emotions":["esperanza","introspeccion"]},{"text":"La verdad es como un león; no necesitas defenderla. Suéltala y se defenderá sola.","author":"San Agustín","source":null,"genre":"cite","emotions":["disciplina","rabia"]},{"text":"El verdadero amor no se conoce por lo que exige, sino por lo que ofrece.","author":null,"source":null,"genre":"cite","emotions":["amor","introspeccion"]},{"text":"Un día sin risa es un día perdido.","author":"Charles Chaplin","source":null,"genre":"cite","emotions":["alegria","euforia"]},{"text":"Quien controla el presente, controla el pasado y quien controla el pasado controlará el futuro.","author":"George Orwell","source":"1984","genre":"cite","emotions":["introspeccion","rabia"]},{"text":"Pies, ¿para qué los quiero si tengo alas para volar?","author":"Frida Kahlo","source":"Diario","genre":"cite","emotions":["euforia","inspiracion"]},{"text":"La memoria del corazón elimina los malos recuerdos y magnifica los buenos, y gracias a ese artificio, logramos sobrellevar el pasado.","author":"Gabriel García Márquez","source":"El amor en los tiempos del cólera","genre":"paragraph","emotions":["nostalgia","amor"]},{"text":"El infierno está vacío y todos los demonios están aquí.","author":"William Shakespeare","source":"La Tempestad","genre":"cite","emotions":["rabia","tristeza"]},{"text":"Ojalá pudiéramos volver al momento exacto en que dejamos de ser felices y corregirlo.","author":null,"source":null,"genre":"cite","emotions":["nostalgia","tristeza"]},{"text":"En la mitad del camino de nuestra vida me encontré en una selva oscura, porque la línea recta estaba perdida.","author":"Dante Alighieri","source":"La Divina Comedia","genre":"poem","emotions":["introspeccion","melancolia"]},{"text":"Nadie puede hacerte sentir inferior sin tu consentimiento.","author":"Eleanor Roosevelt","source":null,"genre":"cite","emotions":["disciplina","rabia"]},{"text":"La herida es el lugar por donde entra la luz.","author":"Rumi","source":null,"genre":"poem","emotions":["esperanza","tristeza","introspeccion"]}]`),w={emotions:ae,quotes:ne},ie="letras_quietas",re=1;let C=null;function S(){return C?Promise.resolve(C):new Promise((e,o)=>{const t=indexedDB.open(ie,re);t.onupgradeneeded=n=>{const a=n.target.result;if(!a.objectStoreNames.contains("quotes")){const i=a.createObjectStore("quotes",{keyPath:"id"});i.createIndex("author","author",{unique:!1}),i.createIndex("genre","genre",{unique:!1}),i.createIndex("is_manual","is_manual",{unique:!1})}if(a.objectStoreNames.contains("emotions")||a.createObjectStore("emotions",{keyPath:"id"}),!a.objectStoreNames.contains("quote_emotions")){const i=a.createObjectStore("quote_emotions",{autoIncrement:!0});i.createIndex("quote_id","quote_id",{unique:!1}),i.createIndex("emotion_id","emotion_id",{unique:!1}),i.createIndex("compound",["quote_id","emotion_id"],{unique:!0})}if(!a.objectStoreNames.contains("interaction_log")){const i=a.createObjectStore("interaction_log",{keyPath:"id",autoIncrement:!0});i.createIndex("quote_id","quote_id",{unique:!1}),i.createIndex("action","action",{unique:!1}),i.createIndex("timestamp","timestamp",{unique:!1})}if(a.objectStoreNames.contains("quote_visibility")||a.createObjectStore("quote_visibility",{keyPath:"quote_id"}),!a.objectStoreNames.contains("saved_quotes")){const i=a.createObjectStore("saved_quotes",{keyPath:"id",autoIncrement:!0});i.createIndex("quote_id","quote_id",{unique:!0}),i.createIndex("saved_at","saved_at",{unique:!1})}},t.onsuccess=n=>{C=n.target.result,e(C)},t.onerror=n=>o(n.target.error)})}async function y(e,o="readonly"){return(await S()).transaction(e,o).objectStore(e)}function x(e){return new Promise((o,t)=>{e.onsuccess=()=>o(e.result),e.onerror=()=>t(e.error)})}async function v(e){const o=await y(e);return x(o.getAll())}async function R(e,o){const t=await y(e);return x(t.get(o))}async function Q(e,o){const t=await y(e,"readwrite");return x(t.put(o))}async function V(e,o){const t=await y(e,"readwrite");return x(t.add(o))}async function J(e,o){const t=await y(e,"readwrite");return x(t.delete(o))}async function se(e){const o=await y(e,"readwrite");return x(o.clear())}async function I(e,o,t){const a=(await y(e)).index(o);return x(a.getAll(t))}async function K(e){const o=await y(e);return x(o.count())}async function ce(){const e=await v("quotes"),o=await v("quote_emotions"),t={};for(const n of o)t[n.quote_id]||(t[n.quote_id]=[]),t[n.quote_id].push(n.emotion_id);return e.map(n=>({...n,emotions:t[n.id]||[]}))}async function le(e){const o=await R("quotes",e);if(!o)return null;const t=await I("quote_emotions","quote_id",e);return{...o,emotions:t.map(n=>n.emotion_id)}}async function ue(e){return R("quote_visibility",e)}async function W(){return v("quote_visibility")}async function U(e,o,t=1){return Q("quote_visibility",{quote_id:e,status:o,weight:t,updated_at:new Date().toISOString()})}async function j(e,o){return V("interaction_log",{quote_id:e,action:o,timestamp:new Date().toISOString()})}async function de(){const e=await v("interaction_log"),o={view:0,copy:0,save:0,discard:0};for(const t of e)o[t.action]!==void 0&&o[t.action]++;return o}async function P(e){return(await I("saved_quotes","quote_id",e)).length>0}async function Y(e,o=null){if(!await P(e))return V("saved_quotes",{quote_id:e,saved_at:new Date().toISOString(),notes:o})}async function $(e){const o=await I("saved_quotes","quote_id",e);if(o.length>0)return J("saved_quotes",o[0].id)}async function D(){const e=await v("saved_quotes"),o=[];for(const t of e){const n=await le(t.quote_id);n&&o.push({...n,saved_at:t.saved_at,saved_id:t.id,notes:t.notes})}return o.sort((t,n)=>new Date(n.saved_at)-new Date(t.saved_at))}async function me(){const e=await v("quotes"),o={};for(const t of e){const n=t.author||"Autor desconocido";o[n]||(o[n]=0),o[n]++}return Object.entries(o).map(([t,n])=>({name:t,count:n})).sort((t,n)=>t.name.localeCompare(n.name,"es"))}async function pe(){return se("quote_visibility")}async function ge(){const e=await v("quote_visibility"),t=(await S()).transaction("quote_visibility","readwrite"),n=t.objectStore("quote_visibility");for(const a of e)a.status==="hidden"&&n.put({...a,status:"active",updated_at:new Date().toISOString()});return new Promise((a,i)=>{t.oncomplete=a,t.onerror=()=>i(t.error)})}async function he(e){const o="manual_"+Date.now()+"_"+Math.random().toString(36).substr(2,6),t={id:o,text:e.text,author:e.author||null,source:e.source||null,genre:e.genre||"cite",is_manual:1,include_in_recs:e.include_in_recs!==void 0?e.include_in_recs:1,created_at:new Date().toISOString()};await Q("quotes",t);const a=(await S()).transaction("quote_emotions","readwrite"),i=a.objectStore("quote_emotions");for(const c of e.emotions||[])i.add({quote_id:o,emotion_id:c});return await new Promise((c,l)=>{a.oncomplete=c,a.onerror=()=>l(a.error)}),await Y(o),o}async function ve(e){await J("quotes",e),await $(e);const o=await I("quote_emotions","quote_id",e),a=(await S()).transaction("quote_emotions","readwrite").objectStore("quote_emotions");for(const i of o)a.delete(i.id||i.__key)}async function fe(){return K("quotes")}async function be(){return K("saved_quotes")}function H(e){return"seed_"+String(e).padStart(4,"0")}async function ye(){const e=await v("quotes");if(e.length>0)return console.log(`Database already has ${e.length} quotes. Skipping seed.`),!1;console.log("Seeding database...");const o=await S(),t=o.transaction("emotions","readwrite"),n=t.objectStore("emotions");for(const r of w.emotions)n.put(r);await new Promise((r,s)=>{t.oncomplete=r,t.onerror=()=>s(t.error)});const a=o.transaction("quotes","readwrite"),i=a.objectStore("quotes");for(let r=0;r<w.quotes.length;r++){const s=w.quotes[r];i.put({id:H(r),text:s.text,author:s.author,source:s.source,genre:s.genre,is_manual:0,include_in_recs:1,created_at:new Date().toISOString()})}await new Promise((r,s)=>{a.oncomplete=r,a.onerror=()=>s(a.error)});const c=o.transaction("quote_emotions","readwrite"),l=c.objectStore("quote_emotions");for(let r=0;r<w.quotes.length;r++){const s=w.quotes[r];for(const u of s.emotions||[])l.add({quote_id:H(r),emotion_id:u})}return await new Promise((r,s)=>{c.oncomplete=r,c.onerror=()=>s(c.error)}),console.log(`Seeded ${w.quotes.length} quotes and ${w.emotions.length} emotions.`),!0}let f={emotions:[],author:null,genre:null},B=[];const xe=10;function X(e){f={...f,...e}}function F(){return{...f}}async function we(){const e=await ce(),o=await W(),t={};for(const r of o)t[r.quote_id]=r;let n=e.filter(r=>{if(!r.include_in_recs)return!1;const s=t[r.id];return!(s&&s.status==="hidden"||f.emotions.length>0&&!f.emotions.some(h=>r.emotions.includes(h))||f.author&&(r.author||"Autor desconocido")!==f.author||f.genre&&r.genre!==f.genre)});if(n.length===0)return null;const a=n.map(r=>{const s=t[r.id];let u=s?s.weight:1;return B.includes(r.id)&&(u*=.1),{quote:r,weight:Math.max(u,.01)}}),i=a.reduce((r,s)=>r+s.weight,0);let c=Math.random()*i,l=a[0].quote;for(const r of a)if(c-=r.weight,c<=0){l=r.quote;break}return B.push(l.id),B.length>xe&&B.shift(),await j(l.id,"view"),l}const qe=.7;async function Ee(e){const o=Z(e);try{await navigator.clipboard.writeText(o)}catch{const n=document.createElement("textarea");n.value=o,n.style.position="fixed",n.style.left="-9999px",document.body.appendChild(n),n.select(),document.execCommand("copy"),document.body.removeChild(n)}return await U(e.id,"hidden",0),await j(e.id,"copy"),!0}async function ke(e){return await Y(e.id),await j(e.id,"save"),!0}async function Le(e){const o=await ue(e.id),n=(o?o.weight:1)*qe;return await U(e.id,"deprioritized",n),await j(e.id,"discard"),!0}async function Se(e){const o=ze(e);if(navigator.share)try{return await navigator.share({text:o}),"shared"}catch(t){t.name!=="AbortError"&&console.error("Share failed:",t)}try{return await navigator.clipboard.writeText(o),"copied"}catch{return"error"}}async function _e(e){const o=Z(e);try{return await navigator.clipboard.writeText(o),!0}catch{const t=document.createElement("textarea");return t.value=o,t.style.position="fixed",t.style.left="-9999px",document.body.appendChild(t),t.select(),document.execCommand("copy"),document.body.removeChild(t),!0}}function Z(e){const o=e.author||"Autor desconocido";let t=`"${e.text}"`;return t+=`
— ${o}`,e.source&&(t+=`, ${e.source}`),t}function ze(e){const o=e.author||"Autor desconocido";let t=`"${e.text}"`;return t+=`
— ${o}`,e.source&&(t+=`, ${e.source}`),t+=`

vía Letras Quietas ✦`,t}const Ce=2500;function m(e,o="info"){const t=document.getElementById("toast-container"),n=document.createElement("div");n.className=`toast toast--${o}`,n.textContent=e,t.appendChild(n),setTimeout(()=>{n.classList.add("exit"),setTimeout(()=>{n.parentNode&&n.parentNode.removeChild(n)},300)},Ce)}let M=null,p={};async function Be(e){M=e,p={...F()},p.emotions||(p.emotions=[]);const o=await v("emotions"),t=await me();Ae(o,t);const n=document.getElementById("drawer-overlay"),a=document.getElementById("filter-drawer");n.classList.add("open"),a.classList.add("open"),document.getElementById("drawer-close").addEventListener("click",T),n.addEventListener("click",i=>{i.target===n&&T()})}function T(){const e=document.getElementById("drawer-overlay"),o=document.getElementById("filter-drawer");e.classList.remove("open"),o.classList.remove("open")}function Ae(e,o){const t=document.getElementById("drawer-body"),n=e.filter(r=>r.category==="primary").sort((r,s)=>r.sort_order-s.sort_order),a=e.filter(r=>r.category==="advanced").sort((r,s)=>r.sort_order-s.sort_order),i=[{id:"cite",label:"Cita célebre"},{id:"poem",label:"Fragmento de poema"},{id:"paragraph",label:"Párrafo"},{id:"long",label:"Segmento largo"}];t.innerHTML=`
    <div class="drawer-section">
      <h3 class="drawer-section-title">Emociones</h3>
      <p class="drawer-section-subtitle">Principales</p>
      <div class="drawer-emotions-grid" id="filter-emotions-primary">
        ${n.map(r=>O(r)).join("")}
      </div>
      <p class="drawer-section-subtitle" style="margin-top: var(--sp-4);">Avanzadas</p>
      <div class="drawer-emotions-grid" id="filter-emotions-advanced">
        ${a.map(r=>O(r)).join("")}
      </div>
    </div>

    <div class="drawer-section">
      <h3 class="drawer-section-title">Autor</h3>
      <input
        type="text"
        class="drawer-author-search"
        id="filter-author-search"
        placeholder="Buscar autor..."
        autocomplete="off"
      />
      <div class="drawer-author-list" id="filter-author-list">
        <div class="drawer-author-item ${p.author?"":"active"}" data-author="">
          Todos los autores
          <span class="drawer-author-count">${o.reduce((r,s)=>r+s.count,0)}</span>
        </div>
        ${o.map(r=>`
          <div class="drawer-author-item ${p.author===r.name?"active":""}" data-author="${r.name}">
            ${r.name}
            <span class="drawer-author-count">${r.count}</span>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="drawer-section">
      <h3 class="drawer-section-title">Género</h3>
      <div class="drawer-genre-list" id="filter-genre-list">
        <div class="drawer-genre-item ${p.genre?"":"active"}" data-genre="">
          Todos los géneros
        </div>
        ${i.map(r=>`
          <div class="drawer-genre-item ${p.genre===r.id?"active":""}" data-genre="${r.id}">
            ${r.label}
          </div>
        `).join("")}
      </div>
    </div>
  `;const c=document.getElementById("filter-drawer");let l=c.querySelector(".drawer-actions");l||(l=document.createElement("div"),l.className="drawer-actions",c.appendChild(l)),l.innerHTML=`
    <button class="btn-secondary" id="btn-clear-filters">Limpiar</button>
    <button class="btn-primary" id="btn-apply-filters">Aplicar filtros</button>
  `,Ie()}function O(e){const o=p.emotions.includes(e.id);return`
    <span class="emotion-tag emotion-tag--${e.id} ${o?"active":""}" data-emotion="${e.id}">
      <span class="dot"></span>
      ${e.label}
    </span>
  `}function Ie(e){document.querySelectorAll(".drawer-emotions-grid .emotion-tag").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.emotion,a=p.emotions.indexOf(n);a>=0?(p.emotions.splice(a,1),t.classList.remove("active")):(p.emotions.push(n),t.classList.add("active"))})}),document.querySelectorAll(".drawer-author-item").forEach(t=>{t.addEventListener("click",()=>{document.querySelectorAll(".drawer-author-item").forEach(n=>n.classList.remove("active")),t.classList.add("active"),p.author=t.dataset.author||null})});const o=document.getElementById("filter-author-search");o&&o.addEventListener("input",t=>{const n=t.target.value.toLowerCase();document.querySelectorAll(".drawer-author-item").forEach(a=>{const i=a.dataset.author.toLowerCase(),c=!n||i.includes(n)||a.dataset.author==="";a.style.display=c?"":"none"})}),document.querySelectorAll(".drawer-genre-item").forEach(t=>{t.addEventListener("click",()=>{document.querySelectorAll(".drawer-genre-item").forEach(n=>n.classList.remove("active")),t.classList.add("active"),p.genre=t.dataset.genre||null})}),document.getElementById("btn-apply-filters").addEventListener("click",()=>{X(p),T(),M&&M()}),document.getElementById("btn-clear-filters").addEventListener("click",()=>{p={emotions:[],author:null,genre:null},document.querySelectorAll(".emotion-tag").forEach(t=>t.classList.remove("active")),document.querySelectorAll(".drawer-author-item").forEach(t=>{t.classList.remove("active"),t.dataset.author||t.classList.add("active")}),document.querySelectorAll(".drawer-genre-item").forEach(t=>{t.classList.remove("active"),t.dataset.genre||t.classList.add("active")})})}let d=null;async function je(e){e.innerHTML='<div class="home-page page-enter" id="home-content"></div>',await E()}async function E(){const e=document.getElementById("home-content");if(!e)return;if(d=await we(),!d){e.innerHTML=Pe();return}const o=await v("emotions"),t={};for(const c of o)t[c.id]=c;const n=await P(d.id),a=d.text.length>280,i=F();e.innerHTML=`
    ${$e(i,t)}
    ${Me(d,t,a)}
    ${Te(n)}
    ${Ne()}
  `,De()}function $e(e,o){const t=[];if(e.emotions.length>0)for(const a of e.emotions){const i=o[a];i&&t.push({label:i.label,type:"emotion",value:a})}if(e.author&&t.push({label:e.author,type:"author",value:e.author}),e.genre){const a={cite:"Cita",poem:"Poema",paragraph:"Párrafo",long:"Segmento largo"};t.push({label:a[e.genre]||e.genre,type:"genre",value:e.genre})}return`
    <div class="active-filters ${t.length>0?"":"hidden"}" id="active-filters">
      ${t.map(a=>`
        <span class="filter-chip">
          ${a.label}
          <button class="filter-chip-remove" data-filter-type="${a.type}" data-filter-value="${a.value}" aria-label="Quitar filtro">✕</button>
        </span>
      `).join("")}
    </div>
    <button class="filter-open-btn" id="btn-open-filters">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="4" y1="21" x2="4" y2="14"></line>
        <line x1="4" y1="10" x2="4" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12" y2="3"></line>
        <line x1="20" y1="21" x2="20" y2="16"></line>
        <line x1="20" y1="12" x2="20" y2="3"></line>
        <line x1="1" y1="14" x2="7" y2="14"></line>
        <line x1="9" y1="8" x2="15" y2="8"></line>
        <line x1="17" y1="16" x2="23" y2="16"></line>
      </svg>
      Filtros
    </button>
  `}function Me(e,o,t){const n=e.author||"Autor desconocido",a=t?e.text.substring(0,280)+"…":e.text;return`
    <div class="quote-card" id="quote-card">
      <p class="quote-text " id="quote-text">
        ${t?a:e.text}
      </p>
      ${t?`
        <button class="quote-expand-btn" id="btn-expand">
          Leer completa ▾
        </button>
      `:""}
      <div class="quote-meta">
        <span class="quote-author">
          <span class="quote-author-name" id="quote-author-name">${n}</span>
        </span>
        ${e.source?`<span class="quote-source">${e.source}</span>`:""}
      </div>
      <div class="quote-emotions">
        ${(e.emotions||[]).map(i=>{const c=o[i];return c?`<span class="emotion-tag emotion-tag--${i}"><span class="dot"></span>${c.label}</span>`:""}).join("")}
      </div>
    </div>
  `}function Te(e){return`
    <div class="action-bar" id="action-bar">
      <button class="action-btn action-btn--copy" id="btn-copy" title="Copiar al portapapeles (se oculta después)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
        </svg>
        Copiar
      </button>
      <button class="action-btn action-btn--save ${e?"saved":""}" id="btn-save" title="Guardar en banco personal">
        <svg viewBox="0 0 24 24" fill="${e?"currentColor":"none"}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
        </svg>
        ${e?"Guardada":"Guardar"}
      </button>
      <button class="action-btn action-btn--discard" id="btn-discard" title="Pasar (baja probabilidad de reaparecer)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
        Pasar
      </button>
      <button class="action-btn action-btn--share" id="btn-share" title="Compartir frase">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="18" cy="5" r="3"></circle>
          <circle cx="6" cy="12" r="3"></circle>
          <circle cx="18" cy="19" r="3"></circle>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
        </svg>
        Compartir
      </button>
    </div>
  `}function Ne(){return`
    <div class="text-center">
      <button class="action-btn action-btn--next" id="btn-next">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="23 4 23 10 17 10"></polyline>
          <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
        </svg>
        Otra frase
      </button>
    </div>
  `}function Pe(){return`
    <div class="bank-empty">
      <div class="bank-empty-icon">✦</div>
      <p class="bank-empty-text">No hay frases disponibles</p>
      <p class="bank-empty-hint">Prueba ajustando los filtros o reseteando el historial en configuración.</p>
      <button class="filter-open-btn" id="btn-open-filters" style="margin-top: 1.5rem;">
        Ajustar filtros
      </button>
    </div>
  `}function De(e){const o=document.getElementById("btn-copy");o&&o.addEventListener("click",async()=>{d&&(o.style.pointerEvents="none",await Ee(d),m("Copiada al portapapeles","success"),setTimeout(()=>E(),600))});const t=document.getElementById("btn-save");t&&t.addEventListener("click",async()=>{if(!d)return;if(await P(d.id)){m("Ya está en tu banco","info");return}await ke(d),m("Guardada en tu banco","info"),t.classList.add("saved"),t.querySelector("svg").setAttribute("fill","currentColor"),t.querySelector("svg + span, span:last-child");const u=t.childNodes;for(const h of u)h.nodeType===Node.TEXT_NODE&&h.textContent.trim()&&(h.textContent=`
        Guardada
      `)});const n=document.getElementById("btn-discard");n&&n.addEventListener("click",async()=>{d&&(n.style.pointerEvents="none",await Le(d),setTimeout(()=>E(),300))});const a=document.getElementById("btn-share");a&&a.addEventListener("click",async()=>{if(!d)return;const s=await Se(d);s==="copied"?m("Texto copiado para compartir","success"):s==="shared"&&m("Compartida","success")});const i=document.getElementById("btn-next");i&&i.addEventListener("click",()=>E());const c=document.getElementById("btn-expand");c&&d&&c.addEventListener("click",()=>{const s=document.getElementById("quote-text");s.textContent=d.text,s.classList.add("expanded"),c.remove()});const l=document.getElementById("btn-open-filters");l&&l.addEventListener("click",()=>Be(()=>E())),document.querySelectorAll(".filter-chip-remove").forEach(s=>{s.addEventListener("click",u=>{const h=u.target.dataset.filterType,_=u.target.dataset.filterValue,b=F();h==="emotion"?b.emotions=b.emotions.filter(z=>z!==_):h==="author"?b.author=null:h==="genre"&&(b.genre=null),X(b),E()})});const r=s=>{var u,h,_,b,z;document.querySelector(".modal-overlay.open")||document.querySelector(".drawer.open")||(s.key==="c"&&!s.ctrlKey&&!s.metaKey?(s.preventDefault(),(u=document.getElementById("btn-copy"))==null||u.click()):s.key==="s"&&!s.ctrlKey&&!s.metaKey?(s.preventDefault(),(h=document.getElementById("btn-save"))==null||h.click()):s.key==="x"||s.key==="Escape"?(s.preventDefault(),(_=document.getElementById("btn-discard"))==null||_.click()):s.key===" "||s.key==="ArrowRight"?(s.preventDefault(),(b=document.getElementById("btn-next"))==null||b.click()):s.key==="f"&&(s.preventDefault(),(z=document.getElementById("btn-open-filters"))==null||z.click()))};document.removeEventListener("keydown",window._homeKeyHandler),window._homeKeyHandler=r,document.addEventListener("keydown",r)}async function Fe(e="json"){const o=await D();let t,n,a;switch(e){case"json":t=He(o),n="letras-quietas-banco.json",a="application/json";break;case"csv":t=Oe(o),n="letras-quietas-banco.csv",a="text/csv";break;case"txt":t=Ge(o),n="letras-quietas-banco.txt",a="text/plain";break;default:throw new Error(`Formato no soportado: ${e}`)}Re(t,n,a)}function He(e){const o=e.map(t=>({text:t.text,author:t.author||"Autor desconocido",source:t.source||null,genre:t.genre,emotions:t.emotions,is_manual:!!t.is_manual,saved_at:t.saved_at}));return JSON.stringify(o,null,2)}function Oe(e){const o="Frase,Autor,Fuente,Género,Emociones,Manual,Guardada",t=e.map(n=>{const a=`"${n.text.replace(/"/g,'""')}"`,i=`"${(n.author||"Autor desconocido").replace(/"/g,'""')}"`,c=`"${(n.source||"").replace(/"/g,'""')}"`,l=n.genre,r=`"${n.emotions.join(", ")}"`,s=n.is_manual?"Sí":"No",u=n.saved_at;return[a,i,c,l,r,s,u].join(",")});return[o,...t].join(`
`)}function Ge(e){return e.map((o,t)=>{const n=o.author||"Autor desconocido";let a=`${t+1}.
`;return a+=`"${o.text}"
`,a+=`— ${n}`,o.source&&(a+=`, ${o.source}`),a+=`
`,a}).join(`
───────────────────────

`)}function Re(e,o,t){const n=new Blob([e],{type:t+";charset=utf-8"}),a=URL.createObjectURL(n),i=document.createElement("a");i.href=a,i.download=o,i.style.display="none",document.body.appendChild(i),i.click(),document.body.removeChild(i),URL.revokeObjectURL(a)}let A=null;function L({title:e,body:o,footer:t,onClose:n}){const a=document.getElementById("modal-overlay"),i=document.getElementById("modal-header"),c=document.getElementById("modal-body"),l=document.getElementById("modal-footer");return i.innerHTML=`
    <h3>${e}</h3>
    <button class="modal-close" id="modal-close-btn" aria-label="Cerrar">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>
  `,c.innerHTML=o,l.innerHTML=t||"",A=n||null,a.classList.add("open"),document.getElementById("modal-close-btn").addEventListener("click",g),a.addEventListener("click",ee),{headerEl:i,bodyEl:c,footerEl:l}}function ee(e){e.target.id==="modal-overlay"&&g()}function g(){const e=document.getElementById("modal-overlay");e.classList.remove("open"),e.removeEventListener("click",ee),A&&(A(),A=null)}let q="";async function Qe(e){e.innerHTML='<div class="bank-page page-enter" id="bank-content"></div>',await k()}async function k(){const e=document.getElementById("bank-content");if(!e)return;const o=await D(),t=await v("emotions"),n={};for(const i of t)n[i.id]=i;let a=o;if(q){const i=q.toLowerCase();a=o.filter(c=>c.text.toLowerCase().includes(i)||(c.author||"").toLowerCase().includes(i)||(c.source||"").toLowerCase().includes(i))}e.innerHTML=`
    <div class="bank-header">
      <h2 class="bank-title">Banco Personal</h2>
      <input
        type="text"
        class="bank-search"
        id="bank-search"
        placeholder="Buscar en mi banco..."
        value="${q}"
        autocomplete="off"
      />
      <button class="bank-add-btn" id="btn-add-quote">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        Agregar
      </button>
    </div>

    ${a.length===0?Ve():Je(a,n)}

    ${o.length>0?`
      <div style="text-align: center; margin-top: var(--sp-8);">
        <button class="btn-secondary" id="btn-export" style="display: inline-flex; align-items: center; gap: var(--sp-2);">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          Exportar banco
        </button>
      </div>
    `:""}
  `,We()}function Ve(){return`
    <div class="bank-empty">
      <div class="bank-empty-icon">📚</div>
      <p class="bank-empty-text">${q?"Sin resultados":"Tu banco está vacío"}</p>
      <p class="bank-empty-hint">${q?"Intenta con otra búsqueda.":"Guarda frases desde la pantalla principal o agrega las tuyas."}</p>
    </div>
  `}function Je(e,o){return`
    <div class="bank-list" id="bank-list">
      ${e.map(t=>Ke(t,o)).join("")}
    </div>
  `}function Ke(e,o){const t=e.author||"Autor desconocido";return`
    <div class="bank-item" data-quote-id="${e.id}">
      <p class="bank-item-text">"${e.text}"</p>
      <div class="bank-item-meta">
        <div>
          <span class="bank-item-author">${t}</span>
          ${e.source?`<span class="bank-item-source"> · ${e.source}</span>`:""}
          ${e.is_manual?'<span class="bank-item-manual">✎ Manual</span>':""}
        </div>
        <div class="bank-item-emotions">
          ${(e.emotions||[]).map(n=>{const a=o[n];return a?`<span class="emotion-tag emotion-tag--${n}" style="font-size: 0.65rem; padding: 1px 6px;"><span class="dot" style="width:5px;height:5px;"></span>${a.label}</span>`:""}).join("")}
        </div>
      </div>
      <div class="bank-item-actions">
        <button class="bank-item-action" data-action="copy" data-id="${e.id}" title="Copiar">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
        </button>
        <button class="bank-item-action bank-item-action--delete" data-action="delete" data-id="${e.id}" data-manual="${e.is_manual||0}" title="Eliminar del banco">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    </div>
  `}function We(e){const o=document.getElementById("bank-search");o&&(o.addEventListener("input",a=>{q=a.target.value,k()}),q&&o.focus()),document.querySelectorAll('[data-action="copy"]').forEach(a=>{a.addEventListener("click",async()=>{const i=a.dataset.id,l=(await D()).find(r=>r.id===i);l&&(await _e(l),m("Copiada al portapapeles","success"))})}),document.querySelectorAll('[data-action="delete"]').forEach(a=>{a.addEventListener("click",async()=>{const i=a.dataset.id;a.dataset.manual==="1"?(L({title:"Eliminar frase",body:`
            <p class="confirm-text">Esta es una frase manual. ¿Quieres eliminarla por completo o solo quitarla del banco?</p>
          `,footer:`
            <button class="btn-secondary" id="modal-cancel">Cancelar</button>
            <button class="btn-secondary" id="modal-remove-bank">Solo del banco</button>
            <button class="btn-primary" id="modal-delete-all" style="background: var(--action-danger);">Eliminar todo</button>
          `}),document.getElementById("modal-cancel").addEventListener("click",g),document.getElementById("modal-remove-bank").addEventListener("click",async()=>{await $(i),g(),m("Eliminada del banco","info"),await k()}),document.getElementById("modal-delete-all").addEventListener("click",async()=>{await ve(i),g(),m("Frase eliminada","info"),await k()})):(await $(i),m("Eliminada del banco","info"),await k())})});const t=document.getElementById("btn-add-quote");t&&t.addEventListener("click",()=>Ue());const n=document.getElementById("btn-export");n&&n.addEventListener("click",()=>Ye())}async function Ue(e){const o=await v("emotions");L({title:"Agregar frase",body:`
      <div class="form-group">
        <label class="form-label">Texto de la frase *</label>
        <textarea class="form-textarea" id="add-text" maxlength="500" placeholder="Escribe o pega la frase aquí..."></textarea>
        <div class="form-char-count" id="add-char-count">0 / 500</div>
      </div>
      <div class="form-group">
        <label class="form-label">Autor <span class="optional">(opcional)</span></label>
        <input class="form-input" id="add-author" placeholder="Nombre del autor" />
      </div>
      <div class="form-group">
        <label class="form-label">Obra / Fuente <span class="optional">(opcional)</span></label>
        <input class="form-input" id="add-source" placeholder="Nombre del libro, poema, etc." />
      </div>
      <div class="form-group">
        <label class="form-label">Emociones * <span class="optional">(al menos una)</span></label>
        <div class="drawer-emotions-grid" id="add-emotions">
          ${o.map(i=>`
            <span class="emotion-tag emotion-tag--${i.id}" data-emotion="${i.id}">
              <span class="dot"></span>
              ${i.label}
            </span>
          `).join("")}
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Género *</label>
        <select class="form-select form-input" id="add-genre">
          <option value="cite" selected>Cita célebre</option>
          <option value="poem">Fragmento de poema</option>
          <option value="paragraph">Párrafo</option>
          <option value="long">Segmento largo</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-checkbox">
          <input type="checkbox" id="add-include-recs" checked />
          Incluir en recomendaciones
        </label>
      </div>
    `,footer:`
      <button class="btn-secondary" id="modal-cancel-add">Cancelar</button>
      <button class="btn-primary" id="modal-save-add">Guardar frase</button>
    `});const t=document.getElementById("add-text"),n=document.getElementById("add-char-count");t.addEventListener("input",()=>{const i=t.value.length;n.textContent=`${i} / 500`,n.classList.toggle("over",i>500)});const a=[];document.querySelectorAll("#add-emotions .emotion-tag").forEach(i=>{i.addEventListener("click",()=>{const c=i.dataset.emotion,l=a.indexOf(c);l>=0?(a.splice(l,1),i.classList.remove("active")):(a.push(c),i.classList.add("active"))})}),document.getElementById("modal-cancel-add").addEventListener("click",g),document.getElementById("modal-save-add").addEventListener("click",async()=>{const i=t.value.trim();if(!i){m("Escribe una frase","info");return}if(i.length>500){m("Máximo 500 caracteres","info");return}if(a.length===0){m("Selecciona al menos una emoción","info");return}const c=document.getElementById("add-author").value.trim()||null,l=document.getElementById("add-source").value.trim()||null,r=document.getElementById("add-genre").value,s=document.getElementById("add-include-recs").checked?1:0;await he({text:i,author:c,source:l,genre:r,emotions:a,include_in_recs:s}),g(),m("Frase agregada a tu banco","success"),await k()})}function Ye(){L({title:"Exportar banco",body:`
      <p class="confirm-text">Elige el formato de exportación:</p>
      <div class="export-options" id="export-options">
        <div class="export-option selected" data-format="json">
          <div>
            <div class="export-option-name">JSON</div>
            <div class="export-option-desc">Formato estructurado, ideal para respaldo</div>
          </div>
        </div>
        <div class="export-option" data-format="csv">
          <div>
            <div class="export-option-name">CSV</div>
            <div class="export-option-desc">Compatible con Excel y Google Sheets</div>
          </div>
        </div>
        <div class="export-option" data-format="txt">
          <div>
            <div class="export-option-name">TXT</div>
            <div class="export-option-desc">Texto plano legible</div>
          </div>
        </div>
      </div>
    `,footer:`
      <button class="btn-secondary" id="modal-cancel-export">Cancelar</button>
      <button class="btn-primary" id="modal-do-export">Exportar</button>
    `});let e="json";document.querySelectorAll(".export-option").forEach(o=>{o.addEventListener("click",()=>{document.querySelectorAll(".export-option").forEach(t=>t.classList.remove("selected")),o.classList.add("selected"),e=o.dataset.format})}),document.getElementById("modal-cancel-export").addEventListener("click",g),document.getElementById("modal-do-export").addEventListener("click",async()=>{await Fe(e),g(),m("Banco exportado","success")})}async function N(e){const o=await de(),t=await fe(),n=await be(),a=await W(),i=a.filter(l=>l.status==="hidden").length,c=a.filter(l=>l.status==="deprioritized").length;e.innerHTML=`
    <div class="settings-page page-enter">
      <h2 class="settings-title">Configuración</h2>

      <div class="settings-section">
        <h3 class="settings-section-title">Historial</h3>
        <div class="settings-stat">
          <span>Frases vistas</span>
          <span class="settings-stat-value">${o.view}</span>
        </div>
        <div class="settings-stat">
          <span>Frases copiadas (ocultas)</span>
          <span class="settings-stat-value">${i}</span>
        </div>
        <div class="settings-stat">
          <span>Frases descartadas</span>
          <span class="settings-stat-value">${o.discard}</span>
        </div>
        <div class="settings-stat">
          <span>Frases guardadas</span>
          <span class="settings-stat-value">${o.save}</span>
        </div>
        <div style="margin-top: var(--sp-4);">
          <button class="settings-btn" id="btn-reactivate">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M1 4v6h6"></path>
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
            </svg>
            Reactivar frases ocultas (${i})
          </button>
          <button class="settings-btn settings-btn--danger" id="btn-reset">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="23 4 23 10 17 10"></polyline>
              <polyline points="1 20 1 14 7 14"></polyline>
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
            </svg>
            Resetear historial completo
          </button>
        </div>
      </div>

      <div class="settings-section">
        <h3 class="settings-section-title">Datos</h3>
        <div class="settings-stat">
          <span>Total de frases en la base</span>
          <span class="settings-stat-value">${t}</span>
        </div>
        <div class="settings-stat">
          <span>Frases en tu banco</span>
          <span class="settings-stat-value">${n}</span>
        </div>
        <div class="settings-stat">
          <span>Frases depriorizadas</span>
          <span class="settings-stat-value">${c}</span>
        </div>
      </div>

      <div class="settings-section">
        <h3 class="settings-section-title">Atajos de teclado</h3>
        <div class="settings-stat">
          <span>Copiar frase</span>
          <span class="settings-stat-value" style="font-family: var(--font-ui);">C</span>
        </div>
        <div class="settings-stat">
          <span>Guardar frase</span>
          <span class="settings-stat-value" style="font-family: var(--font-ui);">S</span>
        </div>
        <div class="settings-stat">
          <span>Pasar / descartar</span>
          <span class="settings-stat-value" style="font-family: var(--font-ui);">X</span>
        </div>
        <div class="settings-stat">
          <span>Otra frase</span>
          <span class="settings-stat-value" style="font-family: var(--font-ui);">Espacio</span>
        </div>
        <div class="settings-stat">
          <span>Abrir filtros</span>
          <span class="settings-stat-value" style="font-family: var(--font-ui);">F</span>
        </div>
      </div>

      <div class="settings-section" style="border-bottom: none;">
        <div class="settings-about">
          <div class="settings-about-name">✦ Letras Quietas</div>
          <p>Frases literarias con intención.</p>
          <p class="settings-about-version">v1.0.0</p>
        </div>
      </div>
    </div>
  `,Xe(e)}function Xe(e){document.getElementById("btn-reactivate").addEventListener("click",()=>{L({title:"Reactivar frases ocultas",body:`
        <p class="confirm-text">Esto hará que las frases que ocultaste al copiarlas vuelvan a aparecer en las recomendaciones.</p>
        <p class="confirm-text">Tu banco personal no se verá afectado.</p>
      `,footer:`
        <button class="btn-secondary" id="modal-cancel-reactivate">Cancelar</button>
        <button class="btn-primary" id="modal-confirm-reactivate">Reactivar</button>
      `}),document.getElementById("modal-cancel-reactivate").addEventListener("click",g),document.getElementById("modal-confirm-reactivate").addEventListener("click",async()=>{await ge(),g(),m("Frases reactivadas","success"),await N(e)})}),document.getElementById("btn-reset").addEventListener("click",()=>{L({title:"Resetear historial",body:`
        <p class="confirm-text">Esto reseteará toda la visibilidad: las frases ocultas volverán a aparecer y las probabilidades se restaurarán.</p>
        <div class="confirm-warning">⚠ Esta acción no se puede deshacer. Tu banco personal se conservará.</div>
      `,footer:`
        <button class="btn-secondary" id="modal-cancel-reset">Cancelar</button>
        <button class="btn-primary" id="modal-confirm-reset" style="background: var(--action-danger);">Resetear</button>
      `}),document.getElementById("modal-cancel-reset").addEventListener("click",g),document.getElementById("modal-confirm-reset").addEventListener("click",async()=>{await pe(),g(),m("Historial reseteado","success"),await N(e)})})}let te="home";async function Ze(){console.log("✦ Letras Quietas — Initializing...");const e=localStorage.getItem("lq-theme")||"dark";document.documentElement.setAttribute("data-theme",e),await ye(),et(),tt(),await oe("home"),console.log("✦ Ready.")}function et(){document.querySelectorAll(".nav-item").forEach(e=>{e.addEventListener("click",()=>{const o=e.dataset.page;o&&o!==te&&oe(o)})})}async function oe(e){te=e,document.querySelectorAll(".nav-item").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)});const o=document.getElementById("app-main");switch(e!=="home"&&window._homeKeyHandler&&document.removeEventListener("keydown",window._homeKeyHandler),e){case"home":await je(o);break;case"bank":await Qe(o);break;case"settings":await N(o);break;default:o.innerHTML="<p>Página no encontrada.</p>"}}function tt(){document.getElementById("btn-theme").addEventListener("click",()=>{const t=(document.documentElement.getAttribute("data-theme")||"dark")==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",t),localStorage.setItem("lq-theme",t),G(t)}),G(document.documentElement.getAttribute("data-theme")||"dark")}function G(e){const o=document.getElementById("btn-theme");e==="light"?(o.innerHTML=`
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    `,o.title="Cambiar a modo oscuro"):(o.innerHTML=`
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>
    `,o.title="Cambiar a modo claro")}document.addEventListener("DOMContentLoaded",Ze);
