import { useState } from 'react'
import './App.css'
import { Layout } from './components/components.jsx'
import { Main } from './components/components.jsx'
import { Form } from './components/components.jsx'
import { Fields } from './components/components.jsx'
import { Button } from './components/components.jsx'
import { HorizontalLine } from './components/components.jsx'
import { DisplayResult } from './components/components.jsx'
import { Footer } from './components/components.jsx'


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
  const [key, setKey] = useState(1)
  

  // Event handler facilitate CSS transitions for the numbers in the results display
  function handleChangeKey(){
    setKey(key+1)
  }

  function handleCalculateAge(){ 
    let year = Number(document.getElementById('year').value);
    let month = Number(document.getElementById('month').value);
    let day = Number(document.getElementById('day').value);

    let todayDate = new Date();
    let birthDate = new Date(year, month-1, day); // Treating the month as an index
    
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
    }

    const diffYears = todayDate.getFullYear() - birthDate.getFullYear();
    const diffMonths = todayDate.getMonth() - birthDate.getMonth();
    const diffDays = todayDate.getDate() - birthDate.getDate();
    let totalYears = diffYears
    let totalMonths = diffMonths
    let totalDays = diffDays
    
    let lastDayPastMonth = new Date(todayDate.getFullYear(),todayDate.getMonth(),0).getDate()
    
    if(diffDays < 0){
      totalMonths -= 1
      totalDays = (lastDayPastMonth - birthDate.getDate()) + todayDate.getDate()
    }
    
    if(diffMonths < 0){
      totalYears -= 1;
      totalMonths = 12 - Math.abs(diffMonths); 
      if(diffDays < 0){
        totalMonths -= 1
      }
    }

    
    if(diffMonths === 0){
      if(diffDays < 0){
        totalMonths = 11;
        totalYears -= 1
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
  }
  return (
    <>
      <Layout>
        <Main>
            <Form onChangeKey={handleChangeKey}>
              <Fields 
                fields={fields} 
                isValidDate={isValidDate} 
                errorMessages={errorMessages} 
                />
              <Button onSubmit={handleCalculateAge} />
              <HorizontalLine />
            </Form>
            <DisplayResult calendar={calendar} key={key}/>
          </Main>
          <Footer />
        </Layout>
    </>
  )
}

