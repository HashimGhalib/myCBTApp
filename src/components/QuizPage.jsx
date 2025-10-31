
import QuizCard from "./QuizCard";
import Result from './Result';
import FetchQuestions from "./FetchQuestions";
import HandleAnswer_and_Restart from "./handleAnswer_and_Restart";



export const QuizPage = () => {
    const { questions, isLoading, error, isOnline } = FetchQuestions(); // from FetchQuestions Component
    const {
        answerDisabled,
        current,
        score,
        finished,
        userAnswers,
        handleAnswer,
        handleFinish,
        handleRestart,
        handleNext,
        handlePrevious,
        handleGoToQuestion
  } = HandleAnswer_and_Restart();

    return ( 
        <div className="quiz-page">
            <div className="quiz-error">
                { isLoading && <p className="loading" >Loading</p> }
                
                {/* Show connection status */}
                {(!isOnline && isLoading ) ? ( 
                    <p className="error">You are offline. Data maybe outdated</p>
                ) : (<p className="loading" ></p>)}

                { !isLoading && error && <p className="error" >{error}</p> }
            </div>

            { finished && <Result score={score} total = {questions.length} onRestart={handleRestart}/> }
            
            { questions && !finished &&
                <QuizCard 
                    answerDisabled={answerDisabled}
                    current={current}
                    questions={questions}
                    score={score}
                    userAnswers={userAnswers}
                    // question={questions[current].question}
                    QImage={questions[current].image}
                    options= {questions[current].options} // options in object are converted into array
                    QNumber={ questions[current].number }
                    total = {questions.length}
                    onAnswer= {handleAnswer}
                    onNext={handleNext}
                    onPrevious={handlePrevious}
                    onGoToQuestion={handleGoToQuestion}
                    onFinish={handleFinish}
                /> 
                 }

        </div>
     );
}