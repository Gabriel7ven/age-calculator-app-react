

export function Form({children, onChangeKey}){
    return (
      <form onSubmit={(e) => {
          e.preventDefault()
          onChangeKey()
      }}
        className="gap-6 flex flex-col max-w-80">
        {children}
      </form>
    )
}

export function Field({children}){
    return (
       <div className="relative border-2 w-10 border-transparent grow flex flex-col">
          {children}
       </div>
    )
}

export function Fields({fields, isValidDate, errorMessages}){
  return (
    <div className='relative flex gap-5'>
       {
        fields.map(field => {
          return (
            <Field key={field.id}>
              <label for={field.id} className={`${isValidDate ? 'text-black' : 'text-red-500'} bg-transparent flex mb-1 font-semibold text-[10px] text-gray-500 tracking-[3px]`}>{field.label.toUpperCase()}</label>
              <input 
                type={field.type} 
                id={field.id} 
                name={field.name} 
                placeholder={field.placeholder} 
                min={field.min} 
                max={field.max} 
                className={`p-2 bg-transparent border-1 ${isValidDate ? 'border-gray-300' : 'border-red-400'} rounded-sm text-black font-extrabold hover:cursor-pointer`}
                required
              />
              <div className="relative bg-transparent flex">
              <small className="absolute bg-transparent text-[8px] italic">{errorMessages[field.id]}</small>
              </div>
            </Field>
          )
        })
      }
    </div>
  )
}



export function DisplayResult({calendar = {}, key}){
  
  return (
    <div className="bg-transparent mt-7 border-2 border-transparent max-w-95 h-auto text-left mt-6">
      <div className='bg-transparent'>
        <p className='font-extrabold text-[55px]/16 italic text-black sm:text-6xl/18'><span key={key} className={`${calendar.years ? 'animate' : ''} mr-3`}> {calendar.years ? calendar.years : '--'}</span>years</p>
      </div>
      <div className='bg-transparent'>
        <p className='font-extrabold text-[55px]/16 italic text-black sm:text-6xl/18'><span  className={`${calendar.years ? 'animate' : ''} mr-3`}>{calendar.months ? calendar.months : '--'}</span>months</p>
      </div>
      <div className='bg-transparent'>
        <p className='font-extrabold text-[55px]/16 italic text-black sm:text-6xl/18'><span className={`${calendar.years ? 'animate' : ''} mr-3`}>{calendar.days ? calendar.days : '--'}</span>days</p>
      </div>
    </div>
  )
}
// shadow-xl/30

export function Main({children}){
  
  return(
      <main className='shadow-xl/30 backdrop-blur-grayscale relative m-auto  w-[350px] relative bg-white rounded-br-[100px] p-5 sm:p-8 sm:w-125  rounded-t-2xl rounded-bl-2xl sm:min-h-[400px]'>
        {children}
      </main>
  )
}

export function Footer(){
  return (
    <div className="text-xs text-center text-gray-500 mb-20 sm:mb-5">
      <p className='text-white'>Challenge by <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">Frontend Mentor</a>. </p>
      <p className='text-white'>Coded by <a href="https://www.linkedin.com/in/gabrie7santos/" target="_blank" className='underline underline-offset-5 hover:font-semibold'>Gabriel Pereira dos Santos</a>.</p>
    </div>
  )
}

export function Layout({ children }){
  return (
    <div className='fixed bg-transparent w-full h-screen flex flex-col'>{children}</div>
  )
}

export function SmallText(){
  return (
    <small></small>
  )
}


export function HorizontalLine(){
  return (
    <div className=" absolute top-33 sm:top-30 border-b-1 border-gray-300 w-77 h-1 sm:w-100"></div>
  )
}


export function Button({onSubmit}){
    return (
        <div className='bg-transparent flex justify-center'>
            <button 
                type="submit" 
                className='z-1 bg-violet-800 rounded-full p-4  hover:bg-violet-900 active:bg-black sm:mt-4 sm:absolute sm:right-8 sm:top-20 hover:cursor-pointer'
                onClick={onSubmit}
                >
                <img src="icon-arrow.svg" alt="arrow icon" aria-label="Botão de submeter formulário" className="w-5 h-5 sm:w-8 sm:h-8"/>
            </button> 
        </div>
    )
}