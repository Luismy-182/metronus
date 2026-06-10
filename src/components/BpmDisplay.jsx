import React from 'react'
import {nombreTempo} from '../helpers/nombreTempo'
const BpmDisplay = ({ bpm }) => {
    

    return (
        <>
            <label htmlFor="range" className='mt-10 text-9xl font-black text-slate-800'>{nombreTempo(bpm)}</label>
            <p className='text-slate-800 font-light'>BPM</p>
            <p className='text-slate-900 mt-1 mb-5'>Moderato</p>
        </>
    )
}

export default BpmDisplay