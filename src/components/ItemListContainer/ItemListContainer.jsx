import { useEffect, useState } from "react";
import { ItemList } from "../ItemList/ItemList";

export const ItemListContainer = () => {
    const [products,setProducts] = useState([])

    useEffect(()=>{
        fetch("/data/products.json")
        .then((res)=>{
            if(!res.ok){
                throw new Error("Hubo un error al buscar productos");
            }
            return res.json();//devuelve los datos
        })
        .then((data)=>{// aca recibe la info del json
            setProducts(data)
        })
        .catch((err)=>{
            console.log(err);
        });
    },[])


        return ( <section>
            <h1>Bienvenido</h1>
            <ItemList list = {products}/>
        </section>
        );
};