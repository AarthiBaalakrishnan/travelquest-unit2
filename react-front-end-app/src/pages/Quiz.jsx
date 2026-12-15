import { useState } from "react";
import cities from "../data/cities";
import { useParams, useNavigate } from "react-router-dom";
import Button from "../components/button";
import StatusMessage from "../components/StatusMessage.jsx";

function Quiz() {

    //get cityId and placeId
    const {cityId, placeId} = useParams();

   //
   const navigate = useNavigate();
    
    //getting the current question
    const [category, setCategory] = useState("All");

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

    const [selectedAnswer, setSelectedAnswer] = useState("");

    //Display the answer is correct or not
    const [result, setResult] = useState("");

    //Calculate score. set initial score as 0
    const [score, setScore] = useState(0);

    //find the city
    const city = cities.find(
        (item) => item.id === Number(cityId)
    );

    //find places
    const place = city?.places?.find(
        (item) => item.name.toLowerCase() === decodeURIComponent(placeId).toLowerCase()
    );

    //get questions from place
    const allQuestions = place?.questions || [];

    const categories = [...new Set(allQuestions.map((question) => question.category))];

    const questions = category === "All"
        ? allQuestions
        : allQuestions.filter(
            (question) => question.category === category
        );

    const currentQuestion = questions[currentQuestionIndex];

    function changeCategory(value) {
        setCategory(value);
        setCurrentQuestionIndex(0);
        setSelectedAnswer("");
        setResult("");
        setScore(0);
    }

    function handleAnswer(option) {
        if (selectedAnswer || !currentQuestion) {
            return;
        }
        setSelectedAnswer(option);

        if (option === currentQuestion.correctAnswer) {
            setResult("Correct Answer!");
            setScore((previousScore) => previousScore + 1);
        } else {
            setResult("Incorrect answer. Try the next question!");
        }
    }

    //move to next question
    function handleNextQuestion() {
        if(currentQuestionIndex === questions.length - 1) {

            navigate("/results", {
                state: {
            score,
            total: questions.length,
            place: place.name,
            category
        }

    });
    return;
}

setCurrentQuestionIndex((previousIndex) => previousIndex + 1);
setSelectedAnswer("");
setResult("");
} 
    
if (!place || questions.length === 0) {
    return (
        <main>
            <h2>Quiz not found</h2>
            <p>Sorry, this quiz is not available.</p>
            <Button onClick={() => navigate("/explore")}>
                Back to explore
            </Button>
        </main>
    );
}
    return (
        <main>
            <h2>{place.name} Quiz</h2>

            <label htmlFor="quiz-category">
                Select Quiz category
            </label>

            <select
                id="quiz-category"
                value={category}
                onChange={(event) =>
                    changeCategory(event.target.value)}>
                <option value="All">
                    All categories
                </option>

                {categories.map((item) => (
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}
            </select>

            {questions.length === 0 ? (
                <p>No questions available for this category.</p>
            ) : (
                <>
                <p>Question {currentQuestionIndex +1} of {questions.length}</p>

            <h3>{currentQuestion.question}</h3>

            <section>
            {currentQuestion.options.map((option) => (
                <Button 
                key={option}
                disabled={selectedAnswer !== ""}
                onClick={() => handleAnswer(option)}   
                >
                    {option}
                </Button>
            ))}

            </section>
           <StatusMessage message={result}/>

            {selectedAnswer && (
                <Button
                onClick={handleNextQuestion}>
                    {currentQuestionIndex === questions.length - 1
                    ? "Finish Quiz"
                    : "Next Question"}
                </Button>
            )}
    </>
)}

        </main>
    );
}
export default Quiz;

