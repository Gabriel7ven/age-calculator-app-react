## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### The challenge

Users should be able to:

- View an age in years, months, and days after submitting a valid date through the form
- Receive validation errors if:
  - Any field is empty when the form is submitted
  - The day number is not between 1-31
  - The month number is not between 1-12
  - The year is in the future
  - The date is invalid e.g. 31/04/1991 (there are 30 days in April)
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page


### Screenshot

![](./screenshot.jpg)


### Links

- Live Site URL: [Add live site URL here](https://age-calculator-gray-nu.vercel.app/)

## My process

### Built with

- CSS custom properties
- [React](https://reactjs.org/) - JS library
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Vite](https://styled-components.com/) - Frontend build tool



### What I learned

On this project I put in practice some relevantes concepts of React, JavaScript and Tailwind CSS, as I show in the exemples below:

State management of components:

``` js
  const [calendar, setCalendar] = useState({})
  const [errorMessages, seterrorMessages] = useState({})
  const [isValidDate, setIsValidDate] = useState(true)
  const [key, setKey] = useState(1)
```
The use of event handlers for change state from child components:

``` js
  function handleChangeKey(){
    setKey(key+1)
  }
```

Date manipulation with JavaScript:

```js
  let birthDate = new Date(year, month-1, day);
```

JSX sintax and creation of components:

```js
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
```

Tailwind CSS with conditions in template literal feature of JavaScript:

```js
className={`p-2 bg-transparent border-1 ${isValidDate ? 'border-gray-300' : 'border-red-400'} rounded-sm text-black font-extrabold hover:cursor-pointer`}
```

### Continued development

I want continue focusing on learning React and others frontend technologies to implement more complex features in future projects.


### Useful resources

- [React](https://react.dev/) - All that I learned about React was in the oficial page. 
- [Tailwind CSS](https://tailwindcss.com/) - Help me a lot with styles. The documentation is very plain, with many useful examples.
- [Vite](https://styled-components.com/) - Here I find useful commands to create the project.


## Author

- LinkedIn - [Gabriel Santos](https://www.linkedin.com/in/gabrie7santos/)
- Frontend Mentor - [@Gabriel7ven](https://www.frontendmentor.io/profile/Gabriel7ven)


## Acknowledgments

I'm amazed with the learning that is possible acquire from oficial documentations. I learned a lot. And it wasn't so dificult.
