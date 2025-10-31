// import HandleAnswer_and_Restart from "./handleAnswer_and_Restart";


const QuizCard = ({ answerDisabled, current, questions, score, userAnswers, QImage, options, QNumber, total, onAnswer, onNext, onPrevious, onGoToQuestion, onFinish }) => {
    // const { handleGoToQuestion } = HandleAnswer_and_Restart()
    return ( 
        <div className="quiz-card">
            <div className="quiz-card-item quiz-card-item-1">
                <div className="question_no_score__container">
                    <h4 className="question-no">Question { QNumber }/{ total }</h4>
                    {/* <h4 className="question_score">Score: { score }</h4> */}
                </div>
                <div className="question-container">
                    <h2 className="quiz-question">{ questions[current].question }</h2>
                    {   
                        QImage && 
                        <img className="question-img" src={ QImage } alt={ QNumber } />
                    }
                </div>
            </div>

            <div className="quiz-card-item quiz-card-item-2">
                
                { options.map((opt, index) => {
                    return (
                        <button
                        onClick={(e) => onAnswer(opt, e)}
                        key={index}
                        disabled={answerDisabled}
                        className={`question-button ${userAnswers[current] === opt ? "selected" : ""}`}
                        >{opt}</button>
                    )
                })  }
            </div>

            <div className="jump-nav"> 
                <p className="jump_to_question__text">Jump to Question:</p> 
                { questions.map((_, i) => ( 
                    <button 
                    key={i} 
                    onClick={() => onGoToQuestion(i)} 
                    className={`jump_to_question__btn ${current === i ? "active" : ""}`} 
                    > {i + 1} 
                    </button> 
                ))} 
            </div>

            {/* Navigation buttons */}
            <div className="previous_next__container" style={{ marginTop: "20px" }} >
                <button 
                onClick={onPrevious}
                className="previous_btn"
                disabled={current === 0}
                > Previous
                </button>

                <button 
                onClick={onNext} 
                className="next_btn"
                disabled={current === questions.length - 1}
                > Next
                </button>

                <button 
                onClick={onFinish} 
                className="submit_btn"
                // disabled={current === questions.length - 1}
                > Finish Quiz
                </button>
            </div>

        </div>
     );
}

export default QuizCard;
