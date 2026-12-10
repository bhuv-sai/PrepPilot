const problemInput = document.getElementById("problemInput");

const addButton = document.getElementById("addButton");

const problemList = document.getElementById("problemList");

const count = document.getElementById("count");

async function loadProblems() {
    try {
        const response = await fetch(
            "http://localhost:5000/api/problems"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch problems");
        }

        const data = await response.json();

        problemList.innerHTML = "";

        data.problems.forEach(problem => {
            const li = document.createElement("li");

            li.textContent = problem.name;

            problemList.appendChild(li);
        });

        count.textContent = `Total Problems: ${data.count}`;

    } catch (error) {
        console.error(error.message);
        count.textContent = "Unable to load problems";
    }
}

async function addProblem() {
    const name = problemInput.value.trim();

    if (!name) {
        alert("Enter a problem name");
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:5000/api/problems",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: name,
                    topic: "Arrays",
                    difficulty: "Easy"
                })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to add problem");
        }

        problemInput.value = "";

        await loadProblems();

    } catch (error) {
        console.error(error.message);
        alert(error.message);
    }
}

addButton.addEventListener("click", addProblem);

loadProblems();