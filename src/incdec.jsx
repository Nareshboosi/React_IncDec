import React from "react";
import { Component } from "react";
 export default  class Incdec extends React.Component{
    constructor(){
        super();
      
        this.state={
           count:0
        }
    }
    Increment=()=>{
        this.setState({count:this.state.count+1})
    }
     Decrement=()=>{
        if(this.state.count>0){
            this.setState({count:this.state.count-1})
        }
    }

    render(){
        return(
               <><div style={{textAlign:"center"}}>

                <h1>Count:{this.state.count}</h1>
        <button onClick={()=>{this.Increment()}}>Increment</button>
        <button onClick={()=>{this.Decrement()}}>Decrement</button>
               </div>
        
        </>
        )
     
        
    }

}

