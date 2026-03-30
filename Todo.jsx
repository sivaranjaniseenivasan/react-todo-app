
import React, { useEffect, useState } from 'react'

const Todo = () => {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [todos, setTodos] = useState([])
    const [error, setError] = useState("")
    const [message, setMessage] = useState("")

    const [editId,setEditId]=useState(-1)
    const [editTitle, seteditTitle] = useState("")
    const [editDescription, seteditDescription] = useState("")


    const apiurl = "http://localhost:8000"

    const handleSubmit = () => {
        setError("")

        if (title.trim() !== '' && description.trim() !== '') {
            fetch(apiurl + "/todos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ title, description })
            })
                .then((res) => res.json())
                .then((data) => {
                    getItems()
                    setTodos((prev) => [...prev, data])
                    setMessage("Item added successfully")
                    setTitle("")
                    setDescription("")

                    setTimeout(() => {
                        setMessage("")
                    }, 3000)
                })
                .catch(() => {
                    setError("Unable to create todo item")
                })
        } else {
            setError("Title and Description are required")
        }
    }

    const handleUpdate=()=>{
                setError("")

        if (editTitle.trim() !== '' && editDescription.trim() !== '') {
            fetch(apiurl + "/todos/"+editId, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ title:editTitle, description:editDescription })
            })
                .then((res) => res.json())
                .then((data) => {
                    getItems()

                    const updatedTodos=todos.map((item)=>{
                        if(item.id==editId){
                            item.title==editTitle
                            item.description==editDescription
                        }
                        return item

                    })
                    setTodos(updatedTodos)
                    setMessage("Item updated successfully")
                    setTitle("")
                    setDescription("")

                    setTimeout(() => {
                        setMessage("")
                    }, 3000)
                    setEditId(-1)
                })
                .catch(() => {
                    setError("Unable to create todo item")
                })
        } else {
            setError("Title and Description are required")
        }

    }
    const handleEdit=(item)=>{
        setEditId(item._id);
        seteditTitle(item.title)
        seteditDescription(item.description)

    }
    const handleEditCancel =()=>{
        setEditId(-1)
    }

    const handleDelete=(id)=>{
        if(window.confirm('are sure want to delete')){
            fetch(apiurl+'/todos/'+id,{
                method:"DELETE"

            })
            .then(()=>{
                const updatedTodos=todos.filter((item)=> item._id !==id)
                setTodos(updatedTodos)
            })
        }


    }


    const getItems = () => {
        fetch(apiurl + "/todos")
            .then((res) => res.json())
            .then((data) => {
                console.log("Backend response:", data)

                if (Array.isArray(data)) {
                    setTodos(data)
                } else if (Array.isArray(data.todos)) {
                    setTodos(data.todos)
                } else if (Array.isArray(data.data)) {
                    setTodos(data.data)
                } else {
                    setTodos([])
                }
            })
            .catch(() => {
                setError("Unable to fetch todo items")
                setTodos([])
            })
    }

    useEffect(() => {
        getItems()
    }, [])

    return (
        <>
            <div className='row p-3 bg-success text-light'>
                <h1>MERN Stack Project Frontend</h1>
            </div>

            <div className='row'>
                <h3>Add item</h3>

                <div className=' form-group d-flex gap-2'>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder='Title'
                    />
                    <input
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder='Description'
                    />
                    <button className='btn btn-dark' onClick={handleSubmit}>Submit</button>
                </div>

                {message && <p className='text-success'>{message}</p>}
                {error && <p className='text-danger'>{error}</p>}
            </div>

            <div className='row mt-3'>
                <h3>Tasks</h3>
                <div className=' col-md-6'>

                <ul className='list-group d-flex'>
                    {
                        Array.isArray(todos) && todos.map((item, index) => (
                            <li key={index} className='list-group-item bg-info d-flex justify-content-between my-2'>
                                <div className='d-flex flex-column'>
                                    {
                                        editId == -1 || editId!== item._id ? <>
                                            <span>{item.title}</span>
                                            <span>{item.description}</span>

                                        </> : 
                                        <>
                                        <div className='d-flex gap-2'>
                                            <input
                                                type="text"
                                                value={editTitle}
                                                onChange={(e) => seteditTitle(e.target.value)}
                                                placeholder='Title'
                                            />
                                            <input
                                                type="text"
                                                value={editDescription}
                                                onChange={(e) => seteditDescription(e.target.value)}
                                                placeholder='Description'
                                            />
                                            
                                        </div>
                                        </>
                                    }
                                    
                                </div>

                                <div className='d-flex gap-2'>
                                
                                {editId == -1 || editId!== item._id ?  
                                    <button className='btn btn-warning' onClick={()=>handleEdit(item)}>Edit</button> : 

                                    <button onClick={handleUpdate}> Update</button>}
                                
                                {editId == -1 || editId!== item._id?


                                    <button className='btn btn-danger' onClick={()=>handleDelete(item._id)}>Delete</button>:
                                    <button className='btn btn-danger' onClick={handleEditCancel}>cancel</button>}
                                
                    
                                </div>
                            </li>
                        ))
                    }
                </ul>
                </div>
            </div>
        </>
    )
}

export default Todo