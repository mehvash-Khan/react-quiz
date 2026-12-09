



export default function NextButton(props:{name:string, correctIndex, index: number, setCurrentIndex}){
    let score = Number(JSON.parse(localStorage.getItem("score")))
     function handleAnswer(name:string,setCurrentIndex){

        if (name === 'Next')
            {
               
                if (props.index === props.correctIndex) {
                    score= score+1;
                    localStorage.setItem("score",JSON.stringify(score))
                }

                setCurrentIndex(props.index+1)
                
            }
            else{
                setCurrentIndex(props.index-1)
            }
     }    
    
    return(
        <button className="rounded-3xl px-6 py-2 m-3 bg-blue-300 hover:bg-blue-200"
        onClick={()=>handleAnswer(props.name,props.setCurrentIndex)}>{props.name}</button>
    )
}