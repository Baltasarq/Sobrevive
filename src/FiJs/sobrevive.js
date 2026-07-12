/*
 *  Sobrevive (c) 2020 Baltasar MIT License <baltasarq@gmail.com>
 *      generado por FI.JS@txtMap, v0.1/ v0.6 20140612
 *      Tue Aug 11 18:41:49 2020
 * 
 *      Portado desde la versión Inform 6 en agosto de 2020:
 *          Traducido al español en mayo-julio de 2010
 *          Primera versión (Survive, en inglés), en diciembre de 2009.
 */


// ========================================================= Hill ////
const locHill = ctrl.places.creaLoc(
    "Colina",
    [ "colina" ],
    "Alguna ${gente, ex multitud}, \
     probablemente de algún pueblo cercano, \
     se está reuniendo en derredor. \
     Parecen realmente enfadados: \
     una barrera de ${soldados, ex soldados} \
     trata de mantenerlos oportunamente alejados. \
     Alguien que adivinas es ${médico, ex doctor}, \
     se está ocupando de ti, mientras un ${oficial, ex oficial} \
     espera impacientemente a que termine."
);
locHill.pic = "res/germanPlaneCrash.jpg";
locHill.setExitBi( "norte", locAwakening2 );

const objSoldiers = ctrl.creaObj(
    "soldados",
    [],
    "Una pareja de soldados guarda los restos del avión, \
     uno podría decir que están esperando a que \
     alguien tome una foto. El resto tratan de \
     calmar a la ${multitud, ex gente}.",
    locHill,
    Ent.Scenery
);

const objCrowd = ctrl.creaObj(
    "multitud",
    [ "gente" ],
    "Esta gente se está volviendo más violenta a cada momento. \
    Te apuntan ferozmente con picas y horcas.",
    locHill,
    Ent.Scenery
);


// ======================================================== Truck ////
const locTruck = ctrl.places.creaLoc(
    "Prisionero",
    [],
    "Unos soldados te ayudan a levantarte, \
    mientras otros te atan las manos a la espalda."
);
locTruck.pic = "res/truck.jpg";

locTruck.preExamine = function() {
    ctrl.print( "Entonces, aparece un camión, \
                 y te ayudan a meterte en la parte de atrás. \
                 Empieza a moverse y toma una carretera cercana. \
                 Muy pronto, tanto la colina, \
                 como el pueblo que se adivinaba en lontananza \
                 quedan ${muy atrás, s}." );
    
    return this.desc;
};


// ================================================ Rear of truck ////
const locRearOfTruck = ctrl.places.creaLoc(
    "Trasera del camión",
    [ "trasera", "caja", "camion" ],
    "Tu ${vista, ex vista} consiste principalmente \
    en la carretera nevada. \
    Dos ${soldados, ex guardias} guardan la salida del camión, \
    mientras tú ocupas el lugar más próximo a la cabina, \
    de la que no puedes ver nada. \
    El poderoso motor del camión ruge montaña arriba, \
    quejándose de vez en cuando del frío y la nieve \
    con roncos tosidos intermitentes."
);
locRearOfTruck.pic = "res/snowedRoad.jpg";
locRearOfTruck.setExitBi( "norte", locTruck );
locRearOfTruck.doEachTurn = function() {
    if ( ( ctrl.getTurns() - this.firstTurnHere ) >= 5 ) {
        npcGuards.desc = "Los soldados tiran de ti...";
        npcGuards.preTalk = function() { return this.desc; };
        locRearOfTruck.desc = npcGuards.desc;
        objView.desc = npcGuards.desc;
        
        if ( ctrl.getTurns() == 5 ) {
            ctrl.print( "El viaje llega a su final... \
                         Los guardias te bajan del camión." ); 
        }
        
        ctrl.print( "Te van empujando hacia ${la cabaña, s} ." );
    }
    
    return;
};

locRearOfTruck.preExamine = function() {
    let toret = this.desc;
    
    if ( this.getTimesExamined() == 0 ) {
        this.firstTurnHere = ctrl.getTurns();
        
        toret = "Después de un tiempo considerable, \
                 acelera en lo que parece ser una carretera \
                 en ascenso constante.</p><p>"
                + toret;
    }
    
    return toret;
};

const objView = ctrl.creaObj(
    "paisaje",
    [ "vista" ],
    "El camión sube montaña arriba, mientras a ambos \
     lados de la carretera no dejas de ver montones de nieve. \
     Ocasionalmente, puedes ver la ladera que ascendéis, \
     tan escarpada como fría.",
    locRearOfTruck,
    Ent.Scenery
);

const npcGuards = ctrl.personas.creaPersona(
    "guardias",
    [ "soldados" ],
    "Están callados y no parecen especialmente comunicativos. \
    O al menos, eso es lo que te parece.",
    locRearOfTruck
);
npcGuards.status = 0;

npcGuards.preTalk = function() {
    let toret = "Te miran pero no dicen nada; parecen incómodos, \
                 y giran la cabeza hacia el ${paisaje, ex paisaje}.";
    
    if ( this.status > 0 ) {
        toret += " Te dan ganas de ${empujarles, golpea soldados} \
                  y saltar del camión.";
    }
    
    ++this.status;
    return toret;
};

npcGuards.preAttack = function() {
    return "No es buena ida. No tienes forma de liberarte \
            de tus ataduras, y tampoco estás en tu mejor momento.";
};


// ============================================= Outside of truck ////
const locOutsideOfTruck = ctrl.places.creaLoc(
    "Afuera del camión",
    [ "trasera", "caja", "camion" ],
    "Tu ${vista, ex vista} consiste principalmente \
    en la carretera nevada. \
    Dos ${soldados, ex guardias} guardan la salida del camión, \
    mientras tú ocupas el lugar más próximo a la cabina, \
    de la que no puedes ver nada. \
    El poderoso motor del camión ruge montaña arriba, \
    quejándose de vez en cuando del frío y la nieve \
    con roncos tosidos intermitentes."
);
locOutsideOfTruck.pic = "res/truck.jpg";
locOutsideOfTruck.setExitBi( "norte", locRearOfTruck );


// ========================================================== Hut ////
const locHut = ctrl.places.creaLoc(
    "Cabaña",
    [ "cabana" ],
    "Este es, defnitivamente, el lugar más remoto \
    en el que puedes esperar ser encontrado. \
    En medio de un collado, sólo una pequeña carretera \
    baja de la sierra."
);
locHut.setExitBi( "norte", locOutsideOfTruck );

locHut.preExamine = function() {
    if ( this.getTimesExamined() == 1 ) {
        ctrl.print( "Parece que habéis llegado por fin \
                     al final de la ascensión. \
                     No te sientes especialmente aliviado \
                     por el término del viaje. \
                     No sabes qué estás haciendo aquí, \
                     ni, especialmente, lo que esperan de ti." );
    }
    
    return this.desc;
}


// ===================================================== Basement ////
const locBasement = ctrl.places.creaLoc(
    "Sótano",
    [ "sotano" ],
    "Frente a ti, la ${escalera, ex escalera} alcanza \
    con sus últimos peldaños una tímida luminosidad \
    que trata de penetrar patéticamente las tinieblas \
    en derredor de tu ${silla, ex silla}, \
    cerca de una ${mesa, ex mesa} que te ocultan \
    los últimos peldaños. Un constante goteo en el suelo pétreo \
    se oye regularmente por detrás de ti, en alguna parte hacia tu \
    izquierda. Las ${paredes, ex paredes} se forman \
    de piedras irregulares. \
    Una película de humedad cubre la base de ${roca, ex roca}, \
    mientras algunos huecos hacen de \
    confortable hogar para el ${musgo, ex musgo}. \
    Cerca de tu cabeza, el ${suelo de madera, ex techo} del primer, \
    y único, piso parece quejarse con crujidos que se repiten \
    al ritmo del ${viento, ex viento}. En alguna parte por encima, \
    una ${ventana, ex ventana} también retiembla \
    a merced de los elementos."
);
locBasement.setExitBi( "norte", locHut );

const objBotella = ctrl.creaObj(
    "botella",
    [],
    "Una botella verdosa, llena de agua. No tiene tapón.",
    locBasement,
    Ent.Scenery
);

const objCorpse = ctrl.creaObj(
    "cadáver",
    [ "cadaver" ],
    "El cadáver del agente encargado de tu interrogatorio. \
    Se está poniendo cada vez más pálido y azul. \
    Tiene un ${reloj, ex reloj}.",
    locBasement,
    Ent.Scenery
);

const objSuitcase = ctrl.creaObj(
    "maletín",
    [],
    "Pues... un caja de mediano tamaño recubierta de cuero \
     y con asa, con forma de... maletín.",
    locBasement,
    Ent.Scenery
);

const objTable = ctrl.creaObj(
    "mesa",
    [],
    "La mesa parece gastada, y múltiples grietas \
    se aprecian en su superficie. Es gruesa, sin embargo, \
    y a prueba de bombas después de todo. Como todo por aquí, \
    una capa de humedad la cubre casi por entero.",
    locBasement,
    Ent.Scenery
);

const objStairs = ctrl.creaObj(
    "escalera",
    [],
    "Bastos peldaños que conducen a la superficie.",
    locBasement,
    Ent.Scenery
);

const objHandkerchief = ctrl.creaObj(
    "pañuelo",
    [ "panuelo" ],
    "El pañuelo de tu interrogador. \
    Probablemente no demasiado limpio, \
    pero tiene buena apariencia de todas formas.",
    locBasement,
    Ent.Portable
);

const objWalls = ctrl.creaObj(
    "paredes",
    [],
    "Las paredes se conforman de piedras irregulares, \
    de diferentes formas y tamaños, que constituyen \
    la cimentación sobre la que se asienta el humilde edificio.",
    locBasement,
    Ent.Scenery
);

const objRats = ctrl.creaObj(
    "ratas",
    [ "bichejos" ],
    "Asquerosos animales.",
    locBasement,
    Ent.Scenery
);

const objWatch = ctrl.creaObj(
    "reloj",
    [],
    "El reloj <i>Pinchbeck</i> del interrogador. \
    Muy bonito y valioso.",
    locBasement,
    Ent.Scenery
);

objWatch.preExamine = function() {
    let toret = this.desc;
    
    toret += "Marca 5:01 pm.";
    
    return toret;
};


const objFloor = ctrl.creaObj(
    "suelo",
    [],
    "Frío suelo de piedra.",
    locBasement,
    Ent.Scenery
);

const objCeiling = ctrl.creaObj(
    "techo",
    [],
    "Sólo se ve la madera del piso superior.",
    locBasement,
    Ent.Scenery
);

const objGlassOfWater = ctrl.creaObj(
    "vaso",
    [],
    "Un vaso de cristal que no posee \
    ninguna característica fuera de lo común.",
    locBasement,
    Ent.Scenery
);

const objWindow = ctrl.creaObj(
    "ventana",
    [],
    "Muy por encima de ti.",
    locBasement,
    Ent.Scenery
);


// ========================================= View over the valley ////
const locViewOverTheValley = ctrl.places.creaLoc(
    "Vista sobre el valle",
    [ "vista", "valle" ],
    "El sol se está poniendo. \
    La vista es maravillosa, indescriptible. \
    Un mar de nubes se extiende bajo tus pies hasta el horizonte. \
    El valle se estira desde la elevación hasta... \
    algún lugar invisble bajo las nubes. \
    Los árboles componen una pintoresca mezcla de verde y blanco, \
    cubriendo todas las montañas que te rodean, \
    coronados por retazos de niebla."
);


// ======================================================== NPC's ////
const player = ctrl.personas.creaPersona(
    "Ernst Poschenrieder",
    [ "ernst" ],
    "Ernst Poschenrieder, piloto de la Luftwaffe.",
    locHill );

const npcDoctor = ctrl.personas.creaPersona(
    "doctor",
    [ "medico" ],
    "De cuarenta y pico, gran bigote, \
    su pelo está empezando a cubrirse de gris. \
    Sería probablemente difícil encontrar a alguien \
    con apariencia más inglesa. \
    Parece afable, algo que dado el ambiente, no te esperabas.",
    locHill );

npcDoctor.status = 0;
npcDoctor.preTalk = function() {
    const player = ctrl.personas.getPlayer();
    const npcOfficer = ctrl.personas.getPersonaById( "oficial" ); 
    
    ctrl.clearAnswers();
    
    if ( this.status == 0 ) {
        player.say( "Was ist passiert?" );
        this.say( "Ahora está consciente... ¡Eh, hijo! ¿Puedes oirme?" );
        player.say( "...ja, ja..." );
        this.say( "¿Entiendes lo que digo?" );
        player.say( "Ja... Sí... Puedo entenderle." );
        npcOfficer.say( "¡Vaya! El alemán bastardo habla inglés..." );
        this.say( "Voy a examinarte, \
                   recibiste un fuerte golpe en la espalda. \
                   Quédate quieto, por favor." );
        
        ++this.status;
    }
    else
    if ( this.status == 1 ) {
        ctrl.print( "Antes de que puedas musitar algo, \
                     el doctor se levanta y empieza a hablarte." );
        this.say( "Bien, hijo. Te has dado un buen golpe, \
                   pero todo está en su sitio, afortunadamente. \
                   No hay huesos rotos, ni heridas graves. \
                   Nada excepto algunas magulladuras." );
        ctrl.print( "El oficial se vuelve hacia ti." );
        npcOfficer.say( "Bien. Ahora podemos llevarnos \
                         al “caballero” a las instalaciones \
                         para interrogatorios." );
        ctrl.print( "Eso de “caballero” no ha sonado nada bien." );
        ++this.status;
    } else {
        ctrl.print( "Parece concentrado, mirando alternativamente \
                     hacia ti y hacia la multitud." );
        this.say( "Espera un momento." );
    }
    
    return;
};

const npcOfficer = ctrl.personas.creaPersona(
    "oficial",
    [],
    "Un oficial está de pie al lado del ${doctor, ex doctor}. \
    Les está dando órdenes a un grupo de ${soldados, ex soldados}.",
    locHill );

npcOfficer.preTalk = function() {
    ctrl.clearAnswers();
    
    if ( npcDoctor.status >= 2 ) {
        this.say( "Tranquilo, ya nos ocupamos de ti." );
        ctrl.goto( locTruck );
    } else {
        this.say( "Ya hablaremos cuando termine de \
               examinarte el ${médico, habla con medico}. \
               O no." );
    }
    
    return;
};


// Achievements ================================================== ///

ctrl.achievements.add( "escapist",
                       "Escapista (saliste del sótano)." );


// Ending ======================================================== ///

function amusing()
{
    return "<p></p><p>\
            Mándame tus comentarios a: baltasarq@gmail.com.</p>";
}

const htmlRestartAmusingEnding =
                        "<div id='dvEnding'><p align='right'>\
                         <a href='javascript: location.reload();'>\
                         <i>Comenzar de nuevo</i></a>.<br/>\
                         <i><a href='#' onClick=\"javascript: \
                         document.getElementById('pAmenity').\
                         style.display='block'; return false\">\
                         Ver curiosidades</a>.</i></p>\
                         <div id='pAmenity' align='right' \
                         style='display: none'>"
                         + amusing() + "</div>";
                         
const htmlRestartEnding = "<p align='right'>\
                         <a href='javascript: location.reload();'>\
                         <i>Comenzar de nuevo</i></a>.</div>";
                         
function endGame(msg, pic)
{
    const dvCmds = document.getElementById( "dvCmds" );
    
    if ( dvCmds != null ) {
        dvCmds.style.display = "none";
    }
    
    if ( arguments.length < 2 ) {
        pic = "res/cloudSea.jpg";
    }

    if ( arguments.length < 1 ) {
        msg = "Estás vivo.";
    }
    
    msg += "<p>Logros:<br/>" + ctrl.logros.completedAsText() + "</p>";
    
    if ( ctrl.achievements.get( "escapist" ).complet ) {
        msg += "<br/>" + htmlRestartAmusingEnding;
    } else {
        msg += "<br/>" + htmlRestartEnding;
    }
    
    ctrl.endGame( msg, pic );
}


// ====================================================== Booting ////
ctrl.setTitle( "Sobrevive" );
ctrl.setIntro( "<p>Capturado por el enemigo, \
                escapar será la menor de tus preocupaciones...</p>" );
ctrl.setPic( "res/cover.jpg" );
ctrl.setAuthor( "baltasarq@gmail.com" );
ctrl.setVersion( "20200812" );
ctrl.personas.changePlayer( player );
ctrl.places.setStart( locDescent );
