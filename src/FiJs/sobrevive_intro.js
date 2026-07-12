// Sobrevive (c) 2020 Baltasar MIT License <baltasarq@gmail.com>

/** The intro is a series of locs. */


const locDescent = ctrl.lugares.creaLoc(
    "Descenso",
    [],
    "Perdiendo altura por momentos, \
     esforzándote en tirar de la palanca de mando, \
     sabes que no es posible hacer nada aparte de \
     intentar levantar el morro del caza. \
     El miedo crece en tu interior al tiempo \
     que los bosques pasan en rápida sucesión, \
     ${cada vez más cerca,s}, cada vez más altos... \
     hasta que es posible distinguir perfectamente sus copas: \
     se te antojan cual fieros barrotes \
     contra los que se estrellará tu avión cual pajarillo herido."
);
locDescent.pic = "res/germanPlaneDown.jpg";
locDescent.audio.src = "res/planeFlying.mp3";

locDescent.preExamine = function() {
    const player = ctrl.personas.getPlayer();

    player.say( "Aufmerksamkeit! Hilfe! \
                     Ich bin Absturz auf ...!" );
    return this.desc;
};


const locCrash = ctrl.places.creaLoc(
    "Crash",
    [],
    "Y entonces, un claro. \
     Una calva en la inmensidad del verde océano \
     de bosques aparece ante ti, justo a tiempo.\
     </p><p>¡La munición! Rápidamente disparas las ametralladoras \
     contra los últimos árboles y el principio del claro, \
     tratando de dejar fuera del avión todos los explosivos \
     que puedan convertir el aterrizaje en una violenta deflagración.\
     </p><p>¡Contacto!... ahí va el tren de aterrizaje... \
     el avión salta sobre el terreno desigual, \
     que afortunadamente resulta ser una colina con algo \
     de pendiente hacia arriba.\
     </p><p>Otra vez, y otra, el miedo casi impide tus movimientos, \
     agarrotando tus brazos, que tiran con todas sus fuerzas \
     de la maldita palanca."
);
locCrash.pic = "res/germanPlaneLow.jpg";
locCrash.audio.src = "res/planeCrash.mp3";
locCrash.setExitBi( "norte", locDescent );

locCrash.preExamine = function() {
    const player = ctrl.personas.getPlayer();
    
    player.say( "Vamos, sube el morro. \
                 Vamos, vamos, sólo un poco, \
                 por el amor de Dios." );

    ctrl.print( "¡CRASH!\
                 </p><p>Bump.\
                 </p><p>Bump. ${Bump, s}." );
    
    return this.desc;
};


const locAwakening1 = ctrl.places.creaLoc(
    "Despertando",
    [],
    "Tu mente parece despertar de un pesado sueño, \
     una cruenta pesadilla. Te deslizas en la realidad de nuevo, \
     ganando consciencia poco a poco de tu cuerpo, \
     quejándose éste del dolor.\
     </p><p>Empiezas a ser consciente de lo que te rodea. \
     Al principio, sontan solo sensaciones: tus miembros, \
     inmóviles y extendidos a lo largo de tu cuerpo, \
     la hierba, fresca y cómoda bajo tu espalda...\
     </p><p>¡Tu espalda!... tu agradable y progresivo paseo por \
     los bordes de la consciencia se transforma \
     en un repentino ataque de pánico, \
     ante la posibilidad de que se haya roto.\
     </p><p>Duele... ¿Será sólo una contusión? \
     No puedes pensar, sólo tratas de hacer que, \
     primero, tu ${mente responda, s}."
);
locAwakening1.pic = "res/hillGermanPlaneCrash.jpg";
locAwakening1.setExitBi( "norte", locCrash );


const locAwakening2 = ctrl.places.creaLoc(
    "Despertando",
    [],
    "La lucha con tu mente, esforzándose con tu cuerpo. \
    </p><p>¡Muévete!, ¡muévete!... \
    </p><p>Y entonces, sucede. Finalmente, mueves un dedo, \
    un brusco latigazo sacude tu pierna derecha.\
    </p><p>Todo está bien. Te relajas. Todo está bien.\
    </p><p>Bueno, casi.\
    </p><p>Entonces, recuerdas; en realidad, nunca lo olvidaste, \
    aunque hasta ahora no fuera tu más alta prioridad. \
    Es un milagro que estés vivo, pero sí, \
    en cualquier caso este es territorio enemigo.\
    </p><p>Por fin, ${abres tus ojos, s}. \
    Una pequeña multitud se reúne a tu alrededor."
);
locAwakening2.pic = "res/hillGermanPlaneCrash.jpg";
locAwakening2.setExitBi( "norte", locAwakening1 );
