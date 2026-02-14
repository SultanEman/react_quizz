export default function Progress({ index, questionNums, points, maxPoints, answer }) {
    return <header className="progress">

        <progress max={questionNums} value={index + Number(answer !== null)}></progress>

        <p>Question <strong>{index + 1}</strong> / <strong>{questionNums}</strong></p>

        <p>
            Points <strong>{points}</strong> / <strong>{maxPoints}</strong>
        </p>
    </header>
}