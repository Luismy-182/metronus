import React from 'react'

const Actions = ({ icono, play = false }) => {
    return (
        <button type="button" className={`p-3 hover:cursor-pointer border-1 border-slate-400 rounded-md flex-1 flex justify-center items-center shadow-md ${play ? 'scale-y-150 hover:scale-y-150' : ''} hover:bg-violet-600  hover:text-white transition-colors duration-300 hover:scale-105 transition-transform ease-in-out`} >
            {icono}
        </button>
    )
}

export default Actions