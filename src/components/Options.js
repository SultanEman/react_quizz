export default function Options({ question, dispatch, answer }) {

    return <div className="options">
        {question.options.map((option, i) => {
            return <button className={`btn btn-option ${answer === i ? 'answer' : ''} ${answer !== null ? i === question.correctOption ? 'correct' : 'wrong' : ''}`} onClick={() => dispatch({ type: 'newAnswer', payLoad: i })} disabled={answer !== null} key={option}>{option}</button>
        })}
    </div >
}