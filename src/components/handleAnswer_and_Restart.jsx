import { useState, useEffect } from "react";
import FetchQuestions from "./FetchQuestions";

const HandleAnswer_and_Restart = () => {
    const { questions } = FetchQuestions();
    const [current, setCurrent] = useState(0);
    const [userAnswers, setUserAnswers] = useState([]); // store user's answers
    const [finished, setFinished] = useState(false);
    const [answerDisabled, setAnswerDisabled] = useState(false);
    const [score, setScore] = useState(0);

    // Handle answer selection
    const handleAnswer = (ans, e) => {
        if (answerDisabled) return;

        // const isCorrect = ans.toLowerCase() === questions[current].answer.toLowerCase();

        // if (isCorrect) {
        //     e.target.classList.add("correct");
        // } else {
        //     e.target.classList.add("incorrect");
        // }

        const updatedAnswers = [...userAnswers];
        updatedAnswers[current] = ans;
        setUserAnswers(updatedAnswers);

        setAnswerDisabled(true);

        setTimeout(() => {
            // Move to next unanswered question
            const nextIndex = updatedAnswers
                .findIndex((answer, i) => 
                    !answer && i !== current
                );

            if (nextIndex !== -1 && nextIndex !== current) {
                setCurrent(nextIndex);
            }

            setAnswerDisabled(false);
        }, 800);
    };

    // Handle manual finish
    const handleFinish = () => {
        setFinished(true);
    };

    // calculating final score 
    useEffect(() => {
        if (finished) {
            const finalScore = userAnswers.reduce((acc, ans, i) => {
            if (!ans) return acc;
            return ans.toLowerCase() === questions[i].answer.toLowerCase()
                ? acc + 1
                : acc;
            }, 0);

            setScore(finalScore);
        }
    }, [finished, userAnswers, questions]);


    // Restart quiz
    const handleRestart = () => {
    setCurrent(0);
    setScore(0)
    setUserAnswers([]);
    setFinished(false);
    setAnswerDisabled(false);
    };

    // Jump to a specific question
    const handleGoToQuestion = (num) => {
    if (num >= 0 && num < questions.length) {
        setCurrent(num);
        setAnswerDisabled(false);
    }
    };

    // Go to next question manually
    const handleNext = () => {
        if (current < questions.length - 1) {
            setCurrent(prev => prev + 1);
            setAnswerDisabled(false);
        }
    };

    // Go to previous question manually
    const handlePrevious = () => {
        if (current > 0) {
            setCurrent(prev => prev - 1);
            setAnswerDisabled(false);
        }
    };

    return { 
        current, 
        score, 
        finished, 
        userAnswers,
        handleAnswer, 
        handleFinish,
        handleRestart, 
        handleGoToQuestion,
        handleNext,
        handlePrevious 
    };


};

export default HandleAnswer_and_Restart;





























// import { useState } from "react";
// import FetchQuestions from "./FetchQuestions";



// const HandleAnswer_and_Restart = () => { 
//     const { questions } = FetchQuestions();
//     const [current, setCurrent] = useState(0);
//     const [score, setScore] = useState(0)
//     const [finished, setFinished] = useState(false)
//     const [answerDisabled, setAnswerDisabled] = useState(false);

//     const handleAnswer = (ans, e) => {
//         setTimeout(() => {
//             if (current < questions.length-1) {
//                 setCurrent(current+1); 
//                 setAnswerDisabled(false);
//                 e.target.classList.remove("correct")
//                 e.target.classList.remove("incorrect");
//                 return
//             } else {
//                 setFinished(true);
//             }
//         }, 1000);

//         if ((ans.toLowerCase() === questions[current].answer.toLowerCase()) && !answerDisabled) {
//                 e.target.classList.add("correct");
//                 setScore(score+1);
//                 setAnswerDisabled(true);
                
//         } else {
//             e.target.classList.add("incorrect");
//             setAnswerDisabled(true);
           
//         }        
//     };

//     const handleRestart = () => {
//         setCurrent(0);
//         setScore(0);
//         setFinished(false)
//         setAnswerDisabled(false);
//         // return navigate("/")
//     }

//     const handleGoToQuestion = (num) => {
//         // console.log(num);
//         setCurrent(num);
//         // console.log(current);
//         // setScore(0);
//         // setFinished(false)
//         // setAnswerDisabled(false);
//         // return navigate("/")
//     }

//     return { current, score, finished, handleAnswer, handleRestart, handleGoToQuestion }
// }

// export default HandleAnswer_and_Restart;
