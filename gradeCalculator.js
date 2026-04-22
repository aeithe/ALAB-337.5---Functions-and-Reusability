//function that provides a letter grade when given a number from 0-100. if anything other than a number within that range is provided, given an invalid score.
function calculateGrade(score) {
    if (score < 0 || score > 100 || NaN(score)) {
        console.log(`User put in an invalid score: ${score}`)
        return "Invalid score"
    }
    else if (score >= 90 && score <= 100) {
        console.log(`User got an A with the score of ${score}`)
        return "A"
    }
    else if (score >= 80 && score <= 89) {
        console.log(`User got a B with a score of ${score}`)
        return "B"
    }
    else if (score >= 70 && score <= 79) {
        console.log(`User got a C with a score of ${score}`)
        return "C"
    }
    else if (score >= 60 && score <= 69) {
        console.log(`User got a D with a score of ${score}`)
        return "D"
    }
    else if (score < 60 && score >= 0) {
        console.log (`User got a F with a score of ${score}`)
        return "F"
    }
}

// shows of log of what is returned with the following grades
console.log(calculateGrade(95))
console.log(calculateGrade(82))
console.log(calculateGrade(73))
console.log(calculateGrade(65))
console.log(calculateGrade(50))
console.log(calculateGrade(-5))
console.log(calculateGrade(105))
