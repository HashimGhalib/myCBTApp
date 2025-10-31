
const Result = ({score, total, onRestart}) => {
    return ( 
        <div className="result">
            <div className="result-score">
                <div>
                    <h2>Score</h2>
                    <h2>{ score }/{ total }</h2>
                </div>
            </div>
            <div className="result-text">
                <h2>Well-done!</h2>
                <p>{((total / score) < 1.5 ) ? 
                    <span>Great job, You did it</span> 
                    : <span>Keep trying</span> 
                    }</p>
            </div>

            <button 
                className="retry-button" 
                onClick={onRestart} 
            >Restart Quiz
            </button>
        </div>
     );
}

export default Result;