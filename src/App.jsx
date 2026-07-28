import React, { useCallback, useEffect, useRef, useState } from 'react'


const App = () => {
  const [length, setLength] = useState(5)
  const [NumberAllowed, setNumberAllowed] = useState(false)
  const [CharAllowed, setCharAlowed] = useState(false)
  const [Password, setPassword] = useState("")
  const passwordRef = useRef(null);
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (NumberAllowed) str += "0123456789";
    if (CharAllowed) str += "!@#$%^&*(){}?/!~";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, NumberAllowed, CharAllowed, setPassword])

  const copyPaswordToclipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, length);
    window.navigator.clipboard.writeText(Password)
  }, [Password])

  useEffect(() => {
    passwordGenerator();
  }, [length, NumberAllowed, CharAllowed, passwordGenerator])
  return (
    <div className='w-full h-screen bg-black flex justify-center items-start p-10  '>
      <div className="w-[50vw] bg-gray-600 rounded-xl p-3">

        <div className="flex bg-red-200 rounded-xl overflow-hidden mb-3">
          <input ref={passwordRef} type="text" className='w-full bg-white p-2 ' placeholder='Password' value={Password} readOnly />
          <button
            onClick={() => {
              copyPaswordToclipboard();
            }}
            className='px-5 bg-blue-500 text-white'>COPY
          </button>
        </div>

        <div className="flex items-center justify-between px-20">

          <div className="flex items-center justify-between">
            <input type="range" min={5} max={15} value={length} className='mr-1 cursor-pointer'
              onChange={(e) => {
                setLength(e.target.value)
              }}
            />
            <label>Length : {length}</label>
          </div>

          <div className="flex items-center justify-between">
            <input type="checkbox" className='mr-1' defaultChecked={NumberAllowed}
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
            />
            <label>Number</label>
          </div>
          <div className='flex items-center justify-between'>
            <input type="checkbox" className='mr-1' defaultChecked={CharAllowed}
              onChange={() => {
                setCharAlowed((prev) => !prev);
              }}
            />
            <label>Character</label>
          </div>
        </div>
      </div>

    </div>
  )
}

export default App
