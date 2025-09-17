import { Navigate } from "react-router";

const Privatemiddleware=(props)=>{
    console.log("props->", props);
    if(!localStorage.getItem("token")){
        return <Navigate to={"/login"}/>
    }
    return(
        <>
        {props.children}
        </>
    )
}
export default Privatemiddleware;