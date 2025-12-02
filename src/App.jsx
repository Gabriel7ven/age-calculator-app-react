import { useState } from 'react'
import './App.css'
import Button from './components/button.jsx'


export function Field({children}){
    return (
       <div className="relative border-2 w-10 border-transparent grow flex flex-col">
          {children}
       </div>
    )
}

export function Form({children}){
    return (
      <form onSubmit={(e) => e.preventDefault()}  
        className="gap-6 flex flex-col max-w-95">
        {children}
      </form>
    )
}

export function DisplayResult({calendar = {}}){
  return (
    <div className="bg-green-200 mt-10 border-2 border-transparent max-w-95 h-auto text-left mt-6">
      <div className='bg-transparent'>
        <p className='font-extrabold text-[55px]/16 italic text-black'><span className='years mr-3'>{calendar.years ? calendar.years : '--'}</span>years</p>
      </div>
      <div className='bg-transparent'>
        <p className='font-extrabold text-[55px]/16 italic text-black'><span className='months mr-3'>{calendar.months ? calendar.months : '--'}</span>months</p>
      </div>
      <div className='bg-transparent'>
        <p className='font-extrabold text-[55px]/16 italic text-black'><span className='days mr-3'>{calendar.days ? calendar.days : '--'}</span>days</p>
      </div>
    </div>
  )
}


export function Main({children}){
  return(
      <main className='m-auto  w-[350px] shadow relative bg-white rounded-br-[100px] p-5 sm:p-8 sm:w-[550px]  rounded-t-2xl rounded-bl-2xl sm:min-h-[400px]'>
        {children}
      </main>

  )
}

export function Footer(){
  return (
    <div className="absolute">
      Challenge by <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">Frontend Mentor</a>. 
      Coded by <a href="#">Gabriel Pereira dos Santos</a>.
    </div>
  )
}

export function Layout({ children }){
  return (
    <div className='bg-orange-200 w-full h-screen flex'>{children}</div>
  )
}
export function SmallText(){
  return (
    <small></small>
  )
}
export default function App() {
  const fields = [
    { label: 'Day', 
      type: 'number', 
      id: 'day', 
      name: 'day',
      placeholder: 'DD', 
      min: 1, 
      max: 31,
    },
    { label: 'Month', 
      type: 'number', 
      id: 'month', 
      name: 'month',
      placeholder: 'MM', 
      min: 1, 
      max: 12,
    },
    { label: 'Year', 
      type: 'number', 
      id: 'year', 
      name: 'year', 
      placeholder: 'YYYY', 
      min: 1900, 
      max: Number(new Date().getFullYear()),
    }, 
  ]

  const [calendar, setCalendar] = useState({})
  const [errorMessages, seterrorMessages] = useState({})
  const [isValidDate, setIsValidDate] = useState(true)

  function handleCalculateAge(){ 
    // setCalendar({})  
    let year = Number(document.getElementById('year').value);
    let month = Number(document.getElementById('month').value);
    let day = Number(document.getElementById('day').value);

    let todayDate = new Date();
    let birthDate = new Date(year, month-1, day); // passando o mês como um índice
    
    let mon = month
    let dayMessage = ''
    let monthMessage = ''
    let yearMessage = ''


    if(!day){
      dayMessage = "This field is required"
    }else if(mon === birthDate.getMonth() ||
       day < 1 || day > 31){
      dayMessage = "Must be a valid date"  // day errorMessage
    }
    
    if(!month){
      monthMessage = "This field is required"
    }else if(month < 1 || month > 12){
      monthMessage = "Must be a valid month" // month errorMessage
    }

    if(!year){
      yearMessage = "This field is required"
    }else if(year > todayDate.getFullYear()){
      yearMessage = "Must be in the past"   // year errorMessage
    }else if(year <= 1900 )
      yearMessage = "Must be greater than 1900"
    // if(dayMessage || monthMessage || yearMessage){
    //   displayResult = false
    // }

    


    const diffYears = todayDate.getFullYear() - birthDate.getFullYear();
    const diffMonths = todayDate.getMonth() - birthDate.getMonth();
    const diffDays = todayDate.getDate() - birthDate.getDate();
    let totalYears = diffYears
    let totalMonths = diffMonths
    let totalDays = diffDays
    
    let lastDayPastMonth = new Date(todayDate.getFullYear(),todayDate.getMonth(),0).getDate()
    
    
    if(diffMonths < 0){
      totalYears = diffYears - 1;
      totalMonths = 12 - Math.abs(diffMonths); // ciclo de 12 meses menos a differença em valor absoluto
    }

    if(diffDays < 0){
      if(diffMonths === 0){
        totalMonths = 11;
      }else{
        totalMonths -= 1; // perde mais um mês
        totalDays = (lastDayPastMonth - birthDate.getDate()) + todayDate.getDate()
      }
    }
    
    seterrorMessages({
      day: dayMessage,
      month: monthMessage,
      year: yearMessage,
    })

    if(dayMessage || monthMessage || yearMessage){
      setIsValidDate(false)
      setCalendar({})
    }else{
      setIsValidDate(true)
      setCalendar({
      years: totalYears,
      months: totalMonths,
      days: totalDays
    })
    }
    
    // alert(errorMessages)
  }
  return (
    <>
      <Layout>
        <Main>
            <Form>
              <div className='flex gap-5'>
              {
                fields.map(field => {
                  return (
                    <Field key={field.id}>
                      <label for={field.id} className={`${isValidDate ? 'text-black' : 'text-red-500'} bg-transparent flex mb-1 font-semibold`}>{field.label.toUpperCase()}</label>
                      <input 
                        type={field.type} 
                        id={field.id} 
                        name={field.name} 
                        placeholder={field.placeholder} 
                        // min={field.min} 
                        // max={field.max} 
                        className={`outline-none p-2 bg-transparent border-2 ${isValidDate ? 'border-gray-500' : 'border-red-400'} rounded-sm text-black font-semibold`}
                        // required
                      />
                      <div className="relative bg-transparent flex">
                      <small className="absolute bg-transparent text-[8px] italic">{errorMessages[field.id]}</small>
                      </div>
                    </Field>
                  )
                })
              }
              </div>
            <Button onSubmit={handleCalculateAge} />
            </Form>
            <DisplayResult calendar={calendar}/>
          </Main>
          {/* <Footer /> */}
        </Layout>
    </>
  )
}

