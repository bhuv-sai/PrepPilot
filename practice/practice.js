function createProgressTracker(studentName) {
    let solved = 0;

    return {
        addProblem: function () {
            solved++;
            console.log(studentName + " solved " + solved + " problems");
        },

        getProgress: function () {
            return solved;
        }
    };
}

const bhuvanaTracker = createProgressTracker("Bhuvana");

bhuvanaTracker.addProblem();
bhuvanaTracker.addProblem();
bhuvanaTracker.addProblem();

console.log("Total:", bhuvanaTracker.getProgress());