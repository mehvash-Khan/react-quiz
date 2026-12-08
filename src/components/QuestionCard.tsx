import type { Question } from "../Question"


export default function QuestionCard(props: { question  : Question }){

    return(
        <>
        <h3>{props.question.text}</h3>
        {
            props.question.options.map((answer)=> <li>{answer}</li>)
        }
        </>
    )

}