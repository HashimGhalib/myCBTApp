import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

// firebase
import { ref, onValue } from "firebase/database";
import { db } from "../firebase/firebase";


const FetchQuestions = () => {
    const [questions, setQuestions] = useState(null);
    const [isLoading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    const { examType, year, subject } = useParams();

    useEffect(() => {
        // Reference
        // const questionsRef = ref(db, `questions/${examType}/${subject}/${subject}${year}`);
        const questionsRef = ref(db, `questions/${examType}/${subject}/${subject}${year}`);
        try {
            const getData = onValue(
                questionsRef, 
                (snapshot) => { // snapshot from firebase
                    if (!snapshot.exists()) {
                        setQuestions([]);
                        setError("No questions found")
                    };

                    const data = snapshot.val();
                    console.log(data);
                    setQuestions(data);
                    setLoading(false);                
                },

                (err) => {
                    // error callback from firebase listener
                    setError(`Error fetching data: ${err.message}`);
                }
            );            
            
            const handleOnline = () => {
                setIsOnline(true);
                setLoading(true);
                setError(null); // clear offline error
            };

            const handleOffline = () => {
                setIsOnline(false);
                setLoading(false);
                setError("You are offline. Please check your internet connection.");
            };

            window.addEventListener("online", handleOnline);
            window.addEventListener("offline", handleOffline);

            return () => {
                    getData(); // getting questions from firebase realtime database
                    window.removeEventListener("online", handleOnline);
                    window.removeEventListener("offline", handleOffline);
            } 

        } catch (err) {
            console.log(err.message);
            setError(`Unexpected error: ${err.message}`);
            setLoading(false);
        };
 
    }, [examType, year, subject]);

    return { questions, isLoading, error, isOnline }
}

export default FetchQuestions;