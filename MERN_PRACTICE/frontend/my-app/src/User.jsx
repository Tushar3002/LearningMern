import { useEffect,useState } from "react";

function User(){
    const [users,setUsers]=useState([])
    const [name,setName]=useState('')
    const [age,setAge]=useState('')

    useEffect(()=>{
        fetch("http://localhost:5000/api/users")
            .then(res=>res.json())
            .then(data=>setUsers(data))
            .catch(err=>console.log(err))
    },[])

    const addUser=async(e)=>{
        e.preventDefault()
        const res=await fetch("http://localhost:5000/api/users",
            {
                method:"post",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, age: Number(age) })
            }
        );
        const data=await res.json()
        setUsers([...users,data])
        setName("")
        setAge("")

    }

    return(
        <div>
            <h1>USERS</h1>
            <form onSubmit={addUser} method="post">
                <label htmlFor="name">Name :</label>
                <input type="text" value={name} placeholder="Enter your name" name="name" id="" onChange={(e)=> setName(e.target.value)} required/>
                <label htmlFor="age">Age : </label>
                <input type="text" name="age" value={age} placeholder="Enter your age" onChange={(e)=>setAge(e.target.value)} />
                <button type="submit">Submit</button>
            </form>

            <ul>
        {users.map(user => (
          <li key={user._id}>{user.name} - {user.age}</li>
        ))}
      </ul>
        </div>
    )
}

export default User;