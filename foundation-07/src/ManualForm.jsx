import React, {useState} from 'react'

const ROLES = ["Frontend" ,"backend" , "AiEngineer"]

const ManualForm = () => {


    // states store krne k rakhni hoti h toh use state use kiya 
    // values m addd hoti h or setvalue se change kr skte h 

    const [values ,setValues] = useState({

        name:"",
        email:"",
        role :"Frontend",
        exp :"" ,
        cover: ""
    })


   // const [name, setName]= useState('')
// errors ko bhi store krna h ,errors ka kya simple object
    const [errors,setErrors] = useState({})

    const [submitted,setSubmitted]=useState(false)


    //square braacket k sath bhi access ke skte h object p

    function set(field){

        return(e) => setValues((v) => ({...v,[field]:e.target.value}))
    }

    function validate(v){

        const e= {} 
        if(!v.name.trim()) e.name = "Name is required"
        if(!v.email.trim()) e.email = "email is requiremail "      

        return e
    }
    function submit (ev){

        ev.preventDefault()
        const e= validate(values)
        setErrors(e)

        if(Object.keys(e).length === 0) setSubmitted(true)
    }


    if(submitted){

        return(
            <div>
            <h1>form submitted sucesss fully {values.name}</h1>
            
            </div>
        )

}




  return (
    <div>
       <form onSubmit={submit} noValidate>
        
        <label>

            Fullname
            <input value={values.name} onChange={set('name')} />
            {errors.name && <span>{errors.name}</span>}
        </label>

        <label>



            Email
            <input value={values.email} onChange={set('email')} />
              {errors.email && <span>{errors.email}</span>}
       
        </label>
        <button type='submit'>Submit</button>
        </form>      
    </div>
  )
}

export default ManualForm
