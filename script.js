// Quiz Function
function checkAnswer(answer, questionNumber) {
  let correctAnswers = {
    1: 'A',
    2: 'A',
    3: 'A',
    4: 'A'
  };

  let resultElement = document.getElementById('result' + questionNumber);
  if (answer === correctAnswers[questionNumber]) {
    resultElement.textContent = "✅ Correct!";
  } else {
    resultElement.textContent = "❌ Wrong answer.";
  }
}

// API Fetch Function
async function getJoke() {
  try {
    const response = await fetch("https://official-joke-api.appspot.com/random_joke");
    const data = await response.json();
    document.getElementById("joke").textContent = `${data.setup} - ${data.punchline}`;
  } catch (error) {
    document.getElementById("joke").textContent = "Error fetching joke!";
  }
}