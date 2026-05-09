// import { useState, useEffect } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//  // const [count, setCount] = useState(0)

//   const [posts,setPosts] = useState([]);
//   const [status,setStatus] = useState("idle");
  
//   const [seconds,setSeconds] = useState(10);

// useEffect (() =>{

// const timerId=setInterval(() => {
//   setSeconds((current) => Math.max(current-1 ,0))
// },1000);

//   return () => {
//     // cleanup
//     clearInterval(timerId);
//   }
// },[])

// useEffect(()=>{

//   const controller = new AbortController()
// // web req krni h async function bna diya
// async function loadPost() {

//   try {
    
//     setStatus("loading");
  
  
//     const response = await fetch("");
//     const data = await 
//     response.json("https://jsonplaceholder.typicode.com/posts",
//       {signal :controller.signal})
//     setPosts(data);
//     setStatus("success")

//   } catch (error) {

    
//   }
// }

// loadPost();

// },[])




// // const addData = () => {

// //   setPosts([
// //     ...posts,"hitesh" ,"sahil" ,
// //   ])
// // }




//   return (
//     <>

// <div>
// <h1>useEffect</h1>
// <h1>{seconds}</h1>

// </div>
//     </>
//   )
// }

// export default App


import { useState, useEffect } from "react";

function App() {

  const [posts, setPosts] = useState([]);

  // Fetch data on page load
  useEffect(() => {

    async function loadPosts() {

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );

      const data = await response.json();

      setPosts(data.slice(0, 5));
    }

    loadPosts();

  }, []);

  // Add new data
  const addData = () => {

    setPosts([
      ...posts,

      {
        id: posts.length + 1,
        title: "Hitesh Choudhary"
      },

      {
        id: posts.length + 2,
        title: "Sahil Chouhan"
      }
    ]);
  };

  return (
    <div>

      <h1>Posts Data</h1>

      <button onClick={addData}>
        Add Data
      </button>

      {
        posts.map((post) => (

          <div
            key={post.id}
            style={{
              border: "1px solid black",
              margin: "10px",
              padding: "10px"
            }}
          >

            <h3>ID : {post.id}</h3>

            <h2>{post.title}</h2>

          </div>

        ))
      }

    </div>
  );
}

export default App;

