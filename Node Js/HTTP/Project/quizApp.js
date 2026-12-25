import readline from 'readline';
import fs from 'fs';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const data = fs.readFileSync('question.json', 'utf-8');
const questions = JSON.parse(data);

let score = 0;
let currentQuestion = 0;

function showQuestions() {
    // check if all question are completed

    if(currentQuestion >= questions.length){
        console.log('\nQuiz completed!');
        console.log(`Your score : ${score} / ${questions.length}`);
        rl.close();
        return;
    }
    const q = questions[currentQuestion];

    console.log(`\nQuestion ${currentQuestion + 1} : ${q.question}`);

    q.options.forEach(option => {
        console.log(option);
    });

    rl.question('Enter Answer : ' , (answer) => {
        answer = answer.trim().toUpperCase();

        if(answer === q.answer) {
            console.log('Correct Answer');
            score++;
        } else {
            console.log('Wrong Answer');
            console.log('Correct Answer is : ', q.answer);
        }
        currentQuestion++;
        showQuestions();
    });
}

console.log("================ Welcome to Quiz app ==================");
showQuestions();