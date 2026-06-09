import React from 'react'
import { useSearchParams } from 'react-router-dom'

export default function UseSearchParams() {
    const[searchParam, setSearchParam] = useSearchParams();
    const currentPage = Number(searchParam.get("page")) || 1;
    const itemsPerPage = 5;

    const allUsers = Array.from({length: 20}, (_, i)=>({
        id: i + 1,
        name: `User ${i+1}`,
        email: `User ${i+1}@gmail.com`,
        role: i % 2 === 0 ? "Frontend": "Backend",
        location: "chennai"
    }))

    const totalPage = Math.ceil(allUsers.length/itemsPerPage);
    const startIndex = (currentPage - 1)* itemsPerPage
    const endIndex = startIndex + itemsPerPage;
    const currentUsers = allUsers.slice(startIndex, endIndex);

    const goToPage = (pageNum) =>{
        if(pageNum >=1 && pageNum<=totalPage){
            setSearchParam({page: pageNum});
        }
    }
    const nextPage = () => {
        if(currentPage < totalPage){
            goToPage(currentPage + 1)
        }
    }

    const prevPage =()=>{
        if(currentPage > 1){
            goToPage(currentPage -1);
        }
    }

  return (
    <div className='container'>
        <h1>User Pagination</h1>
        <div className='card-container'>
            {
                currentUsers.map((user)=>(
                    <div className='card' key={user.id}>
                           <h3>ID: {user.id}</h3>
                           <h3>Name: {user.name}</h3>
                           <h3>Email: {user.email}</h3>
                           <h3>Role: {user.role}</h3>
                           <h3>Location: {user.location}</h3>
                    </div>
                ))
            }
        </div>

        <div className='pagination'>
            <button onClick={prevPage}><span>Back</span></button>
            {
                Array.from({length: totalPage},(_,i)=>i+1).map((pageNum)=>(
                    <button onClick={()=>goToPage(pageNum)} key={pageNum}>
                        {pageNum}
                    </button>
                ))
            }
            <button onClick={nextPage}><span>Next</span></button>
        </div>
      
    </div>
  )
}
