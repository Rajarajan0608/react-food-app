import React,{useState, useEffect} from 'react'

export default function Crud() {
    const[user, setUser] = useState([]);
    const[name, setName] = useState("");
    const[email, setEmail] = useState("");
    const[editId, setEditId] = useState(null);

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res)=>res.json())
        .then((data)=>{
            setUser(data);
        });
    }, []);

    const addItem = ()=>{
        if(name && email){
            fetch("https://jsonplaceholder.typicode.com/users",{
                method: "POST",
            body: JSON.stringify({
                name,
                email
            }),
            headers: {
                "Content-Type": "application/json"
            }
            })
            .then((res)=> res.json())
            .then((data)=>{
                const newUser = {
                    ...data,
                    id: user.length+1
                };
                setUser([...user, newUser]);
                setName("");
                setEmail("");
            });  
        }
    }

    const handleDelete = (id)=>{
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
            method: "DELETE"
        })
        .then(()=>{
            setUser(
                user.filter(
                    (person)=> person.id !==id
                )
            )
        })
    }

    const handleEdit =(person)=>{
        setName(person.name);
        setEmail(person.email);
        setEditId(person.id);
    }

    const handleUpdate = ()=> {
        fetch(
            `https://jsonplaceholder.typicode.com/users/${editId}`,
            {
                method: "PUT",
                body: JSON.stringify({
                    name,
                    email
                }),
                headers: {
                    "Content-Type": "application/json"
                }
            }
        )
        .then((res) => res.json())
      .then(() => {

        const updatedUser =
          user.map((person) => {

            if (person.id === editId) {

              return {
                ...person,
                name,
                email
              };
            }
            return person;
          });
        setUser(updatedUser);

        setName("");
        setEmail("");
        setEditId(null);
      });
    }

  return (
    <div className='container'>
        <h1>Users Table</h1>
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Options</th>
                </tr>
            </thead>

            <tbody>
                {
                    user.map((person)=>(
                        <tr key={person.id}>
                            <td>{person.id}</td>
                            <td>{person.name}</td>
                            <td>{person.email}</td>
                            <td>
                                <button className='edit-btn' onClick={()=>handleEdit(person)}>
                                    Edit
                                </button>

                                <button className='delete-btn' onClick={()=>handleDelete(person.id)}>
                                    Delete
                                </button>
                            </td>

                        </tr>
                    ))
                }
                <tr>
                    <td></td>
                    <td>
                        <input 
                        type="text"
                        value={name}
                        onChange={(e)=>
                            setName(e.target.value)
                        }
                        />
                    </td>

                    <td>
                        <input 
                        type="text"
                        value={email}
                        onChange={(e)=>
                            setEmail(e.target.value)
                        }
                        />
                    </td>

            <td>

              {
                editId ? (
                  <button
                    className="update-btn"
                    onClick={handleUpdate}
                  >
                    Update
                  </button>
                ) : (
                  <button
                    className="add-btn"
                    onClick={addItem}
                  >
                    Add User
                  </button>

                )
              }

            </td>
                </tr>
            </tbody>
        </table>
      
    </div>
  )
}
