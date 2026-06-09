// import React, { createContext, useState } from 'react'
// import UserCard from './UserCard'
// import Rendering from './Rendering'
// import './App.css'
// import UseState from './UseState'
// import ConditionalForm from './ConditionalForm'
// import UseEffect from './UseEffect'
// import UseRefHook from './UseRefHook'
// import FormComponent from './ContextHook/FormComponent'
// import MiniChatApplication from './MiniChatApplication'
// import Home from './Routing/Home'
// import About from './Routing/About'
// import Services from './Routing/Services'
// import Contact from './Routing/Contact'
// import Profile from './Routing/Profile'
// import UiUxDesign from './Routing/UiUxDesign'
// import WebDev from './Routing/WebDev'
// import AppDevelopment from './Routing/AppDevelopment'
// import { BrowserRouter,Link,Route,Routes } from 'react-router-dom'
// import UserList from './UseParamsHook/UserList'
// import UserDetails from './UseParamsHook/UserDetails'
// import Task12 from './Task12'
// import UseSearchParams from './UseSearchParams'
// import CustomHook from './CustomHook'
// import Crud from './Crud'

// import SelfIntro from './SelfIntro'

// export const pass = createContext();

import React from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./Res_Components/Navbar";
import Home from "./Res_Pages/Home";
import About from "./Res_Pages/About";
import Contact from "./Res_Pages/Contact";
import Profile from "./Res_Pages/Profile";
import Footer from "./Res_Components/Footer";
import Menu from "./Res_Pages/Menu";
import Starters from "./Res_Menu/Starters";
import MainCourse from "./Res_Menu/MainCourse";
import Desserts from "./Res_Menu/Desserts";
import OnlineMenu from "./Res_Pages/OnlineMenu";
import FoodDetails from "./Res_Pages/FoodDetails";
import PaginationMenu from "./Res_Pages/PagenationMenu";
import AdminMenu from "./Res_Pages/AdminMenu";


export default function App() {

  // const[mode, setMode] = useState("light");
  // const[formData, setFormData] = useState({
  //   name: "",
  //   age: "",
  //   city: ""
  // })
  
// const user1 = {
// name: "Kamal",
// age: 25,
// city: "Salem"
// };

// const user2 = {
// name: "Arun",
// age: 24,
// city: "Chennai"
// };

// const user3 = {
// name: "Hari",
// age: 23,
// city: "Coimbatore"
// };

// const user4 = {
// name: "Rahul",
// age: 26,
// city: "Madurai"
// };

// const user5 = {
// name: "Vijay",
// age: 22,
// city: "Erode"
// };
  return (
//     <>
//     {/* <Crud/> */}
//       {/* <CustomHook/> */}

//         {/* <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<UseSearchParams />} />
//       </Routes>
//     </BrowserRouter> */}

//     {/* <Task12/> */}
//         {/* Task - 10 */}
//     {/* <Home/>
//     <About/>
//     <Services/>
//     <Contact/>
//     <Profile/>
//     <UiUxDesign/>
//     <WebDev/>
//     <AppDevelopment/> */}
//     {/* <BrowserRouter>
//     <div className='navbar'>
//       <Link to={"/Home"}>Home</Link>
//       <Link to={"/About"}>About</Link>
//       <Link to={"/Services"}>Services</Link>
//       <Link to={"/Contact"}>Contact</Link>
//       <Link to={"/Profile"}>Profile</Link>
//     </div>
//     <Routes>
//       <Route path='/Home'element={<Home/>} />
//       <Route path='/About' element={<About/>}/>
//       <Route path='/Contact' element={<Contact/>}/>
//       <Route path='/Services' element={<Services/>}>
//       <Route path='Web' element={<WebDev/>}/>
//       <Route path='UiUx' element={<UiUxDesign/>}/>
//       <Route path='App' element={<AppDevelopment/>}/>
//       </Route>
//       <Route path='/Profile' element={<Profile/>}/>

//     </Routes>
//     </BrowserRouter> */}
//                           {/* Task - 11 */}
//     {/* <BrowserRouter>
//     <Routes>
//        <Route path='/' element={<UserList/>}/>
//       <Route path='/user/:id' element={<UserDetails/>}/>
//     </Routes>
//     </BrowserRouter> */}


//     {/* <MiniChatApplication/> */}
//     {/* <pass.Provider value={{mode,setMode,formData,setFormData}}>
//       <div className={mode === "light" ? "container light" : "container dark"}>
//        <FormComponent/>
//       </div>
//     </pass.Provider> */}

//     {/* <Rendering/> */}
//     {/* <UseState/> */}
//     {/* <ConditionalForm/> */}
//     {/* <UseEffect/>                          */}
//         {/* <UseRefHook/> */}


//                             {/* TASK - 1 */}
//     {/* <SelfIntro/>
//     <p> My goal is to work in a challenging environment where I can
//        enhance my technical skills and contribute to innovative software
//         solutions. </p> */}

//                                 {/* Task -2  */}

//   {/* <h1>User Details: </h1>
// <h3>User 1:</h3>
//   <UserCard
//     name={user1.name}
//     age={user1.age}
//     city={user1.city}
//   />
//   <h3>User 2:</h3>
//   <UserCard
//     name={user2.name}
//     age={user2.age}
//     city={user2.city}
//   />
// <h3>User 3:</h3>
//   <UserCard
//     name={user3.name}
//     age={user3.age}
//     city={user3.city}
//   />
// <h3>User 4:</h3>
//   <UserCard
//     name={user4.name}
//     age={user4.age}
//     city={user4.city}
//   />
// <h3>User 5:</h3>
//   <UserCard
//     name={user5.name}
//     age={user5.age}
//     city={user5.city}
//   /> */}
        
//     </>
<>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/profile" element={<Profile/>}/>
      <Route path="/menu" element={<Menu/>}>
      <Route path="starters" element={<Starters/>}/>
      <Route path="maincourse" element={<MainCourse/>}/>
      <Route path="desserts" element={<Desserts/>}/>
      </Route>
      <Route path="/onlinemenu" element={<OnlineMenu/>}/>
      <Route path="/food/:id" element={<FoodDetails/>}/>
      <Route path="/pagination" element={<PaginationMenu/>}/>
      {/* <Route path="/Admin" element={<AdminMenu/>}/> */}
    </Routes>
       <Footer/>
    </BrowserRouter>
    </>
  )
}
