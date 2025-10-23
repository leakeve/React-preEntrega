import { useEffect, useState } from "react"
import { useParams } from "react-router-dom";
import { ItemDetail } from "../ItemDetail/ItemDetail";

export const ItemDetailContainer = () => {
    const [detail,setDetail]= useState({});
    const {id}= useParams();
    useEffect(()=> {
        fetch("/data/products.json")
        .then((res)=>{
            if(!res){throw new Error("No se encontro el Producto");}
            return res.json();
        })
        .then((data)=>{
            const found = data.find(prod => prod.id === id)
            if (found){
                setDetail(found);
            }else{
                throw new Error("No encontro Producto");
            }

        })
        .catch(() => {});
    },[id]);

    return (<main>
        {Object.keys(detail).length ? (
          <ItemDetail detail={detail}/>
        ):(
        <p>Cargando....</p>
        )}
    </main>
    );
}