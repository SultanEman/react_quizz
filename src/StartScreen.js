export default function StartScreen({ questionsNum, dispatch }) {
    return <div className="start">
        <h2>Welcome to React Quizz</h2>
        <h3>{questionsNum} questions to test your react mstery</h3>
        <button className="btn btn-ui" onClick={() => dispatch({ type: 'startQuizz' })}>Let's Start</button>
    </div>
}