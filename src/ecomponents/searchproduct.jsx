import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

const Searchproduct = () => {

    const[searchparams,setSearchparams]=useSearchParams();
    

    useEffect(() => {
        fetch('https://dummyjson.com/products/search?q=phone')
            .then(res => res.json())
            .then(console.log);
    })
    return (
        <>

        </>
    )
}
export default Searchproduct;