import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


function year() {
    let yrs = [];
    for (let y=2001; y<=2017; y++) {
        yrs.push(y);
    }
    return yrs;
};

const years = year();
const subjects = ["Mathematics", "English", "Physics", 
                "Chemistry", "Biology", "Literature-in-english",
                "Government"];
const examTypes = ["JAMB", "WAEC", "NECO"] 
    

export const Home = () => {
    let [year, setYear] = useState("");
    let [subject, setSubject] = useState("");
    let [examType, setExamType] = useState("");
    let [selected, setSelected] = useState(false)
    let navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(year, subject);
        (examType && year && subject) ? navigate(`/quiz/${examType.toLowerCase()}/${year}/${subject.toLowerCase()}`)
        : alert("select Exam type, Year and Subject")

    }

    useEffect(()=>{
        (examType && year && subject) ? setSelected(true) : setSelected(false)
    },[examType, year, subject])

    return ( 
        <div className="home-container">
            <div className="home">
                <h1>JAMB, WAEC and NECO <br />Online Mock Examinations</h1>
                <div>
                    <form 
                        onSubmit={handleSubmit} 
                        className="home-form">

                    {/* SELECT EXAMINATION TYPE */}
                    <select 
                        value={examType} 
                        onChange={(e) => setExamType(e.target.value)}
                        className="home-select"
                    >
                        <option value="">
                            Select Type of Examination
                        </option>
                        {examTypes.map((exam_type, index) => (
                            <option 
                                value={exam_type}
                                key={index} 
                                name='examType' 
                        >{exam_type}
                        </option>
                        ))}
                    </select>

                    {/* SELECT EXAMINATION YEAR */}
                    <select 
                        value={year} 
                        onChange={(e) => setYear(e.target.value)}
                        className="home-select"
                    >
                        <option value="">
                            Select Year of Examination
                        </option>
                        {years.map((yr, index) => (
                            <option 
                                value={yr}
                                key={index} 
                                name='year' 
                        >{yr}
                        </option>
                        ))}
                    </select>

                    {/* SELECT SUBJECT */}
                    <select 
                        value={subject} 
                        onChange={(e)=> setSubject(e.target.value)}
                        className="home-select"
                    >
                        <option value="">
                            Select Subject
                        </option>
                        {subjects.map((sub, index) => (
                            <option 
                                value={sub}
                                key={index} 
                                name='subject' 
                        >{sub}
                        </option>
                        ))}
                    </select>

                    { selected && <button type="submit"
                        // onClick={() => navigate("/quiz/" + year)}
                        className="home-button"
                        >Submit
                        </button>
                    }
                    </form>
                </div>
            </div>
        </div>
     );
}