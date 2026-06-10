/**
    *@param{number} bpm - el bpm
    *@returns{string} - el nombre del tempo en italiano
**/

export const nombreTempo=(bpm)=>{
    switch(bpm){
        case bpm <=40:
            return 'Largo';
        
        case bpm >40 && bpm <=60:
            return 'Grave';
        case bpm >60 && bpm <=76:
            return 'Andagio';
        case bpm >76 && bpm <=108:
            return 'Andante';
        case bpm >108 && bpm <=120:
            return 'Moderato';
        case bpm >120 && bpm <=130:
            return 'Allegretto';
        case bpm >130 && bpm <=150:
            return 'Allegro';
        case bpm >150 && bpm <=170:
            return 'Vivance';
        case bpm >170:
            return 'Presto';
        default: 'Selecciona un rango';
    }
}