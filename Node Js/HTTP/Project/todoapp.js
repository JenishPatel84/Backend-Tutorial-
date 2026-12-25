import fs from 'fs';
import readline from 'readline';

const FILE = 'todo.txt';

if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, JSON.stringify([]));
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const loadtask = () => {
    const data = fs.readFileSync(FILE, 'utf8');
    return JSON.parse(data);
}

const savetask = (tasks) => {
    fs.writeFileSync(FILE, JSON.stringify(tasks));
}

const showTasks = () => {
    console.log('\n------------- TODO LIST -------------\n');
    console.log('1. Add Task');
    console.log('2. View Tasks');
    console.log('3. Delete Task');
    console.log('4. Update Task Status');
    console.log('5. Exit\n');
    rl.question('Choose an option : ', handleMenu);
}

const displayTasks = (tasks) => {
    console.log('\n------------- TASKS -------------\n');
    tasks.forEach((taskParam, index) => {
        console.log(`${index + 1}. ${taskParam.task} - ${taskParam.completed ? 'Completed' : 'Pending'}`);
    });
}

function handleMenu(option) {
    switch (option) {
        case '1':
            rl.question('Enter task : ', (task) => {
                if (!task.trim()) {
                    console.log('Task cannot be empty.');
                    showTasks();
                    return;
                }
                const tasks = loadtask();
                tasks.push({ task, completed: false });
                savetask(tasks);
                console.log('Task added successfully!');
                showTasks();
            });
            break;
        case '2':
            const tasks = loadtask();
            if (tasks.length === 0) {
                console.log('No tasks found!');
            } else {
                displayTasks(tasks);
            }
            showTasks();
            break;
        case '3':
            const taskToDelete = loadtask();
            if (taskToDelete.length === 0) {
                console.log('No tasks found!');
                showTasks();
                return;
            }

            displayTasks(taskToDelete);
            rl.question('Enter task number to delete : ', (taskNumber) => {
                const index = Number(taskNumber) - 1;
                if (Number.isInteger(index) && index >= 0 && index < taskToDelete.length) {
                    taskToDelete.splice(index, 1);
                    savetask(taskToDelete);
                    console.log("task deleted successfully");
                } else {
                    console.log("Invalid task number");
                }
                showTasks();
            })
            break;
        case '4':
            const tasksToUpdate = loadtask();
            if (tasksToUpdate.length === 0) {
                console.log('No tasks found!');
                showTasks();
                return;
            }

            displayTasks(tasksToUpdate);
            rl.question('Enter task number to update : ', (taskNumber) => {
                const index = Number(taskNumber) - 1;
                if (!Number.isInteger(index) || index < 0 || index >= tasksToUpdate.length) {
                    console.log('Invalid task number');
                    showTasks();
                    return;
                }

                console.log('1. Completed');
                console.log('2. Pending');
                rl.question('Choose task status : ', (status) => {
                    if (status !== '1' && status !== '2') {
                        console.log('Invalid status option');
                        showTasks();
                        return;
                    }

                    tasksToUpdate[index].completed = status === '1';
                    savetask(tasksToUpdate);
                    console.log('Task status updated successfully!');
                    showTasks();
                });
            });
            break;
        case '5':
            rl.close();
            break;
        default:
            console.log("Invalid Option, Please try again");
            showTasks();
    }
}

showTasks();