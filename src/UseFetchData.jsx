import React,{useState, useEffect} from 'react'

 export default function UseFetchData(url) {
    const[users, setUsers] = useState([]);
    const[loading, setLoading] = useState(false);
    const[error, setError] = useState(null);

    useEffect(()=>{
        async function fetchUser() {
            try {
                setLoading(true);
                const response = await fetch(url);
                if(!response.ok){
                    throw new Error("Failed to fetch data");
                }
                const data = await response.json();
                console.log(data);
                setUsers(data);
            } 
            catch (err) {
                setError(err.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchUser();
    },[url]);
  return {users, loading, error};
}

