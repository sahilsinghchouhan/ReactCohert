import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  

  const [products, setProducts] = useState([]);


  useEffect(()=>{
    
    async function loadProducts() {
  
      const response = await fetch("https://fakestoreapi.com/products");
  
      const data = await response.json() ;
  
      setProducts(data);
  
      
    }
    loadProducts()
  },[])


  return (
    <>
    <div>

      <h1>hello doston</h1>
      {
        products.map((product)=>(
          <div key={product.id}>
          
            <h3>{product.title}</h3>
            <img src={product.image}
            width="100"
             />
          </div>
        ))
      }

      
    </div>
      
    </>
  )
}

export default App

//import { useState } from "react";

// function App() {

//   const [users, setUsers] = useState([]);

//   async function loadUsers() {

//     const response = await fetch(
//       "https://jsonplaceholder.typicode.com/users"
//     );

//     const data = await response.json();

//     setUsers(data);
//   }

//   return (
//     <div>

//       <button onClick={loadUsers}>
//         Load Users
//       </button>

//       {
//         users.map((user) => (

//           <div key={user.id}>

//             <h3>{user.name}</h3>

//             <img
//               src={user.image}
//               width="100"
//             />

//           </div>

//         ))
//       }

//     </div>
//   );
// }

// export default App;
