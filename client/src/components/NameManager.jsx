import { useState, useEffect } from 'react';
import axios from "axios";

function NameManager() {
    const [ name, setName ] = useState("");
    const [ names, setNames ] = useState([]);

    const fetchNames = async () =>{
        const res = await axios.get(
            "http://localhost:5000/api/names"
        );
        setNames(res.data);
    };

    const addName = async () =>{
        if(!name.trim()) return;

        await axios.post(
            "http://localhost:5000/api/names",
            {name}
        );
        setName("");
        fetchNames();
    };

    useEffect(()=>{
        fetchNames();
    }, []);


    return (
        <div> 
            <h1>Name Manager</h1>
            <input
               value = {name}
               onChange = {(e)=> setName(e.target.value)}
               placeholder = "Enter Name"
            />

            <button onClick = {addName}>
                Add
            </button>

            <ul>
                {names.map(item=>(
                    <li key={item._id}>
                        {item.name}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default NameManager;