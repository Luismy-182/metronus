import React from 'react'

const Compas = ({ compas }) => {
    return (
        <button type="button" className="border-1 border-slate-400 text-violet-600 px-5 rounded-md  h-10 flex items-center flex-1 hover:cursor-pointer justify-center shadow-sm hover:bg-violet-600 hover:text-white transition-colors duration-300 hover:scale-105 transition-transform ease-in-out" >
           {compas}
        </button>
    )
}

export default Compas