import React from 'react'
import { useState } from 'react'
import Pulse from './components/Pulse';
import Compas from './components/Compas';
import Actions from './components/Actions';
import BpmDisplay from './components/BpmDisplay';
import TapTempo from './components/TapTempo';
const App = () => {

  //estados
  const [playing, setPlaying] = useState(false);
  const [bpm, setBpm] = useState(120);
  const [compas, setCompas] = useState("4/4");
  const [currentBeat, setCurrentBeat] = useState(120);
  const [lastTap, setLastTap] = useState(0);



  const min = 10;
  const max = 400;
  const step = 1;



  return (
    <div className='max-w-6xl bg-white mx-auto'>
      <div className="min-h-[100vh] flex justify-center px-6">
        <div className="mt-10">
          <h1 className='text-3xl md:text-6xl uppercase text-violet-500 font-bold text-center'>Metrónomo</h1>
          <div className="flex flex-col items-center">
            <BpmDisplay bpm={bpm} />
            <Pulse />
            <input type="range"
              name="range"
              id="range"
              min={min}
              max={max}
              step={step}
              value={bpm}
              className='mt-5 w-full'
              onInput={(e) => setBpm(e.target.value)}
            />
            <div className="flex justify-between w-full">
              <div className="">
                <p>{min}</p>

              </div>
              <div className="">
                <p>{max}</p>

              </div>
            </div>

          </div>
          <h2 className='text-left mt-10'>compás</h2>

          <div className="flex gap-2 mt-2">

            <Compas compas={"2 / 4"} />
            <Compas compas={"3 / 4"} />
            <Compas compas={"4 / 4"} />
            <Compas compas={"6 / 8"} />
          </div>

          <div className=" mt-15 flex justify-center gap-3 ">
            <Actions
              icono={

                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
                </svg>

              }

            />
            <Actions

              icono={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
              </svg>
              }
              play={true}
            />
            <Actions icono={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>}
            />
          </div>
          <TapTempo />
        </div>
      </div>
    </div>
  )
}

export default App




