export default function NextQuestion({ answer, dispatch, index, questionsNum }) {

    if (index < questionsNum - 1) return <>
        {answer !== null ? <button className="btn btn-ui" onClick={() => dispatch({ type: 'nextQuestion' })}>Next</button> : null}
    </>

    if (index === questionsNum - 1) return <>
        {answer !== null ? <button className="btn btn-ui" onClick={() => dispatch({ type: 'finished' })}>Finish</button> : null}
    </>
}