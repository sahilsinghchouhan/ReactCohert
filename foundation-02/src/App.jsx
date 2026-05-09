//import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


// fetch ->api -> data lake -> variable

const shows = [{
id:1,
title:"hacker1",
time: "5:00",
hall : "hall A"

},
{
  id:1,
title:"hacker2",
time: "6:00",
hall : "hall b"

},

{
  
id:1,
title:"hacker3",
time: "7:00",
hall : "hall c"

},
];

function App() {
 // const [count, setCount] = useState(0)


 const name = "sahil" ;
  return (

    <div>


      <h1>hello </h1>

      <section className='grid'>

        {
          shows.map((show)=> (
            <article>
              <p className='tag'>{show.hall}</p>
              <h3>{show.title}</h3>
              <p className='muted'>{show.time}</p>
            </article>
          ))
        }
      </section>





      <h1>hello {name} from project 2</h1>
    </div>
  )
}

export default App
