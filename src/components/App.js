import { useEffect, useReducer } from 'react';
import Header from './Header';
import Main from './Main';
import Loader from './Loader'
import StartScreen from '../StartScreen';
import Question from './Question';
import Error from './Error'
import NextQuestion from './NextQuestion';
import Progress from './Progress';
import FinishScreen from './FinishScreen';
import Footer from './Footer';
import Timer from './Timer';

const SECS_PER_QUESTION = 30;

function reducer(state, action) {
    switch (action.type) {
        case 'dataRecieved':
            return { ...state, status: 'ready', questions: action.payLoad }
        case 'dataFailed':
            return { ...state, status: 'error' }

        case 'startQuizz':
            return { ...state, status: 'active', secondsRemaining: state.questions.length * SECS_PER_QUESTION }

        case 'newAnswer':
            const question = state.questions.at(state.index);
            return { ...state, answer: action.payLoad, points: action.payLoad === question.correctOption ? state.points + question.points : state.points }

        case 'nextQuestion':
            return { ...state, index: state.index + 1, answer: null }

        case 'finished':
            return { ...state, status: 'finished', highScore: state.points > state.highScore ? state.points : state.highScore }

        case 'reset':
            return { ...initialState, status: 'ready', questions: state.questions, highScore: state.highScore }

        case 'tick':
            return { ...state, secondsRemaining: state.secondsRemaining - 1, status: state.secondsRemaining === 0 ? 'finished' : state.status }


        default:
            throw new Error('Unknown Action');
    }
}

const initialState = {
    questions: [],

    // 'ready' 'loading' 'error' 'active'
    status: 'loading',
    index: 0,
    answer: null,
    points: 0,
    totalSeconds: 50,
    secondsRemaining: null,
    highScore: 0,
}

function App() {
    const [{ questions, status, index, answer, points, highScore, secondsRemaining }, dispatch] = useReducer(reducer, initialState);

    const questionsNum = questions.length;

    const maxPoints = questions.reduce((acc, cur) => {
        return acc + cur.points;
    }, 0);

    useEffect(function () {
        fetch('http://localhost:9000/questions')
            .then(res => res.json())
            .then(data => dispatch({ type: 'dataRecieved', payLoad: data }))
            .catch(err => dispatch({ type: 'dataFailed' }))
    }, [])

    return <div className="app">
        <Header />
        <Main>
            {status === 'loading' && <Loader />}

            {status === 'error' && <Error />}

            {status === 'ready' && <StartScreen questionsNum={questionsNum} dispatch={dispatch} />}



            {status === 'active' && <>
                <Progress questionNums={questionsNum} index={index}
                    maxPoints={maxPoints}
                    points={points}
                    answer={answer}
                />
                <Question question={questions[index]} dispatch={dispatch} answer={answer} />

                <Footer>
                    <Timer dispatch={dispatch} secondsRemaining={secondsRemaining} />

                    <NextQuestion answer={answer} dispatch={dispatch} index={index} questionsNum={questionsNum} />
                </Footer>
            </>}


            {status === 'finished' && <FinishScreen points={points} maxPoints={maxPoints} highScore={highScore} dispatch={dispatch} />}
        </Main>
    </div>
}

export default App;