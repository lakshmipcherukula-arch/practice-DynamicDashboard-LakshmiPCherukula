const DynamicDashboard = () =>{
    const userName = "Bob";
    const isPremium = true;
    const tasks = [ 
        {taskId:1, taskName :"Wash the dishes" , completed:true },
        {taskId:2, taskName :"Water the plants" , completed:false},
        {taskId:3, taskName :"Vaccum the floor" , completed:true }
    ];
    const completedTasksCount = tasks.filter(task => task.completed).length;
    const incompleteTasksCount = tasks.length - completedTasksCount;
    
    return(
        <div>
            <h1>Welcome, {userName}! </h1>
            {isPremium ? <p>Thanks for being a premium member</p> : <p>Upgrade to premium to enjoy exclusive features</p>}
           <p> Todays Date: { new Date().toLocaleDateString()} </p>
           <ul> {tasks.map((task) => 
            
            <li key= {task.taskId}
                style={{ color: task.completed ? "Green" : "Red"} }>
                {task.completed ? "✅" : "❌"}
                {task.taskName}
            </li> )}
            
            </ul>
            <p>
                 Completed Tasks Count, {completedTasksCount}
            </p>
            <p>
                 InCompleted Tasks Count, {incompleteTasksCount}
        
            </p>

        </div>
    );

}
export default DynamicDashboard;