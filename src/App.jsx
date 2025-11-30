import { useState } from 'react'
import './App.css'
import Button from './components/button.jsx'


export function Field({children}){
    return (
       <div className="border-2 grow flex flex-col">
          {children}
       </div>
    )
}

export function Form({children}){
    return (
      <form onSubmit={(e) => e.preventDefault()}  
        className="bg-gray-200 gap-5 flex justify-between w-[380px]">
        {children}
      </form>
    )
}

export function DisplayResult({calendar = {}}){
  
   // Example birth date: June 15, 1990
  // let message = `Year: ${date.getFullYear()},\n Month: ${date.getMonth() + 1},\n Day: ${date.getDate()}
  // \n\n Year: ${birthDate.getFullYear()},\n Month: ${birthDate.getMonth() + 1},\n Day: ${birthDate.getDate()}
  // \n\n Years: ${date.getFullYear() - birthDate.getFullYear()},
  // Months: ${date.getMonth() - birthDate.getMonth()},
  // Days: ${date.getDate() - birthDate.getDate()}`;
  //
  // alert(message)

  return (
    <div className="border-2 border-green-600 w-[380px] h-auto text-left mt-6">
      <div className='bg-green-300'>
        <p><span className='years mr-3'>{calendar.years ? calendar.years : '--'}</span>years</p>
      </div>
      <div className='bg-green-200'>
        <p><span className='months mr-3'>{calendar.months ? calendar.months : '--'}</span>months</p>
      </div>
      <div className='bg-green-300'>
        <p><span className='days mr-3'>{calendar.days ? calendar.days : '--'}</span>days</p>
      </div>
    </div>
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
      max: String(new Date().getFullYear()),
    }, 
  ]


  const [calendar, setCalendar] = useState({})
  
  
 

  function handleCalculateAge(){ 
    setCalendar({})  
    let year = Number(document.getElementById('year').value);
    let month = Number(document.getElementById('month').value);
    let day = Number(document.getElementById('day').value);
    
    let todayDate = new Date();
    let birthDate = new Date(year, month-1, day); // passando o mês como um índice
    
    let mon = month

    if(year < 1900 ||
       month < 1 || month > 12 ||
       day < 1 || day > 31){
        return
      }
      else if(mon === birthDate.getMonth()){
        alert("O dia que você forneceu é maior do que a quantidade de dias do mês especificado")
      }

    const diffYears = todayDate.getFullYear() - birthDate.getFullYear();
    const diffMonths = todayDate.getMonth() - birthDate.getMonth();
    const diffDays = todayDate.getDate() - birthDate.getDate();
    // alert(diffMonths)
    let totalYears = diffYears
    let totalMonths = diffMonths
    let totalDays = diffDays

    let lastDayPastMonth = new Date(todayDate.getFullYear(),todayDate.getMonth(),0).getDate()
    
    if(diffMonths < 0){
      totalYears = diffYears - 1;
      totalMonths = 12 - Math.abs(diffMonths); // ciclo de 12 meses menos a differença em valor absoluto
      if(diffDays < 0){
        totalMonths -= 1; // perde mais um mês
        totalDays = (lastDayPastMonth - birthDate.getDate()) + todayDate.getDate()
      }
    }

    if(diffMonths === 0){
      if(diffDays < 0){
        totalYears -= 1;
        totalMonths = 11;
        totalDays = (lastDayPastMonth - birthDate.getDate()) + todayDate.getDate()

          //   alert(`lastDayPastMonth: ${lastDayPastMonth}\n
          // birthDate: ${birthDate.getDate()}\n
          // totalDays: ${totalDays}`)
      }
    }
    setCalendar({
      years: totalYears,
      months: totalMonths,
      days: totalDays
    })
    
  }
  return (
    <>
        <div className='relative bg-orange-300 rounded-br-[100px] p-8 w-[550px] h-[400px] rounded-t-2xl rounded-bl-2xl'>
          <Form>
            {
              fields.map(field => {
                return (
                  <Field key={field.id}>
                    <label for={field.id} className="bg-green-200 flex mb-1 font-semibold">{field.label.toUpperCase()}</label>
                    <input 
                      type={field.type} 
                      id={field.id} 
                      name={field.name} 
                      placeholder={field.placeholder} 
                      min={field.min} 
                      max={field.max} 
                      className="p-2 bg-orange-100 border-2 border-gray-500 rounded-sm"
                      required
                    />
                  </Field>
                )
              })
            }
            <Button onSubmit={handleCalculateAge} />
          </Form>

          <DisplayResult calendar={calendar}/>
        </div>
        
        
        
        <div class="attribution">
          Challenge by <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">Frontend Mentor</a>. 
          Coded by <a href="#">Gabriel Pereira dos Santos</a>.
        </div>
    </>
  )
}

