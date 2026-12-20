const defaultSelector =
document.querySelectorAll(".title");
defaultSelector.forEach((item) =>{
item.addEventListener('click', ()=>{
    // Nav button focus animations
    if(item === defaultSelector[0]){
        defaultSelector[1].classList.remove("active");
        defaultSelector[0].classList.add("active");
        document.querySelector(".img2").src = "./documents/notes 2.svg";
        document.querySelector(".img1").src = "./documents/list.svg";
        
    }
    else if(item === defaultSelector[1]){
        defaultSelector[0].classList.remove("active");
        defaultSelector[1].classList.add("active");
        document.querySelector(".img1").src = "./documents/list 2.svg";
        document.querySelector(".img2").src = "./documents/notes.svg";
    }
     if(item.classList.contains("active")){
        if(item === defaultSelector[0]){
            item.classList.remove("hoverr");
            document.querySelector(".img1").src = "./documents/list.svg";
        } else if(item === defaultSelector[1]){
            item.classList.remove("hoverr");
            document.querySelector(".img2").src = "./documents/notes.svg";
        }
    }

    // Display after clicking Nav buttons
    if(item === defaultSelector[0]){
        document.querySelector(".cover").style.display = "initial";
        document.querySelector(".cover").style.transform = "scale(0.9)";
        setTimeout(()=>{
           document.querySelector(".cover").style.transform = "scale(1)"; 
        }, 200);
        document.querySelector(".secondCover").style.display = "none";
    } else if(item === defaultSelector[1]){
        document.querySelector(".cover").style.display = "none";
        document.querySelector(".secondCover").style.transform = "scale(0.9)";
        setTimeout(()=>{
           document.querySelector(".secondCover").style.transform = "scale(1)"; 
        }, 200);
        document.querySelector(".secondCover").style.display = "initial";
    }
  });
  // Nav button hover animations
  item.addEventListener('mouseenter', ()=>{
    if(item.classList.contains("active")){
        if(item === defaultSelector[0]){
            item.classList.remove("hoverr");
            document.querySelector(".img1").src = "./documents/list.svg";
        } else if(item === defaultSelector[1]){
            item.classList.remove("hoverr");
            document.querySelector(".img2").src = "./documents/notes.svg";
        }
    } else{
        if(item === defaultSelector[0]){
            item.classList.add("hoverr");
            document.querySelector(".img1").src = "./documents/list 3.svg";
        } else if(item === defaultSelector[1]){
            item.classList.add("hoverr");
            document.querySelector(".img2").src = "./documents/notes 3.svg";
        }
    }
  });
  item.addEventListener('mouseleave', ()=>{
    if(item.classList.contains("active")){
        if(item === defaultSelector[0]){
            item.classList.remove("hoverr");
            document.querySelector(".img1").src = "./documents/list.svg";
        } else if(item === defaultSelector[1]){
            item.classList.remove("hoverr");
            document.querySelector(".img2").src = "./documents/notes.svg";
        }
    } else{
        if(item === defaultSelector[0]){
            item.classList.remove("hoverr");
            document.querySelector(".img1").src = "./documents/list 2.svg";
        } else if(item === defaultSelector[1]){
            item.classList.remove("hoverr");
            document.querySelector(".img2").src = "./documents/notes 2.svg";
        }
    }
  });
});

const defaultSelector2 =
document.querySelectorAll(".action");
defaultSelector2.forEach((default1) =>{
default1.addEventListener(('click'), ()=>{
    // Switching between status buttons
    if(default1 === defaultSelector2[0]){
        defaultSelector2[1].classList.remove("default");
        defaultSelector2[2].classList.remove("default");
        defaultSelector2[0].classList.add("default");
    }
    else if(default1 === defaultSelector2[1]){
        defaultSelector2[0].classList.remove("default");
        defaultSelector2[2].classList.remove("default");
        defaultSelector2[1].classList.add("default");
    }
    else{
        defaultSelector2[0].classList.remove("default");
        defaultSelector2[1].classList.remove("default");
        defaultSelector2[2].classList.add("default");
    }
});
});

const imageGrow =
document.querySelectorAll(".title");
imageGrow.forEach((grow) =>{
    // Nav button animations
    grow.addEventListener('mouseenter', ()=>{
        if(imageGrow[0] === grow){
            document.querySelector(".img1").style.transform = "scale(1.1)";
        } else if(imageGrow[1] === grow){
            document.querySelector(".img2").style.transform = "scale(1.1)";
        }
    });
    grow.addEventListener('mouseleave', ()=>{
        if(imageGrow[0] === grow){
            document.querySelector(".img1").style.transform = "scale(1)"; 
        } else if(imageGrow[1] === grow){
           document.querySelector(".img2").style.transform = "scale(1)"; 
        }
    });
});

const realTemplate =
document.querySelector(".taskTemplate");
const itask =
document.querySelector("#itask");
const field =
document.querySelector("#field");
const footerText =
document.querySelector(".footerText");
const template =
document.querySelector(".addedTask");
const taskContainer =
document.querySelector(".taskContainer");

// Saving task to Local Storage
    let savedTask = JSON.parse(localStorage.getItem("tasks")) || [];

// Creating Tasks
        function createTask(taskText, index){
        const newTask =
        template.cloneNode(true);
        newTask.querySelector(".taskText").textContent = taskText.text;
        newTask.classList.remove("taskTemplate");
        if(taskText.completed){
            newTask.querySelector(".taskText").classList.add("strike");
            newTask.querySelector("#check input").checked = true;
        }

        // Display after adding Task
        footerText.style.display = "none";
        document.querySelector(".cover").style.height = "auto";
        document.querySelector(".cover").style.paddingBottom = "10vh";
        newTask.style.display = "flex";
        newTask.style.transform = "scale(0.95)";
        setTimeout(()=>{
           newTask.style.transform = "scale(1)";
        }, 100);

        const tasks =
        Array.from(taskContainer.querySelectorAll(".addedTask"));
        const completedTasks =
        newTask.querySelector(".taskText").classList.contains("strike");
        if(completedTasks){
            const numberOfCompletedTasks =
            taskContainer.querySelectorAll(".strike");
            document.querySelector("#activeTask").innerHTML = tasks.length-numberOfCompletedTasks.length+" Active";
            document.querySelector(".completed").innerHTML = numberOfCompletedTasks.length+"/"+tasks.length;
            document.querySelector(".total").innerHTML = tasks.length;

            // Progress Bar Animation
            const progressBar =
            document.querySelector(".surge");
            const progressBarLogic =
            (numberOfCompletedTasks.length/tasks.length)*100;
            progressBar.style.width = `${progressBarLogic}%`;
        } else{
            const numberOfCompletedTasks =
            taskContainer.querySelectorAll(".strike");
            document.querySelector("#activeTask").innerHTML = tasks.length-numberOfCompletedTasks.length+" Active";
            document.querySelector(".completed").innerHTML = numberOfCompletedTasks.length+"/"+tasks.length;
            document.querySelector(".total").innerHTML = tasks.length;

            // Progress Bar Animation
            const progressBar =
            document.querySelector(".surge");
            const progressBarLogic =
            (numberOfCompletedTasks.length/tasks.length)*100;
            progressBar.style.width = `${progressBarLogic}%`;
        }

        // Strike through Animation
        const completedTask =
        newTask.querySelector(".checkk");
        completedTask.addEventListener('click', ()=>{
        const tasks =
        Array.from(taskContainer.querySelectorAll(".addedTask")).slice(1);
        newTask.querySelector(".taskText").classList.toggle("strike");
        // Saving task to localstorage
        savedTask[index].completed =
        newTask.querySelector(".taskText").classList.contains("strike");
        localStorage.setItem("tasks", JSON.stringify(savedTask));

        // Counting Tasks after strike animation
        const completedTasks =
        newTask.querySelector(".taskText").classList.contains("strike");
        if(completedTasks){
            const numberOfCompletedTasks =
            taskContainer.querySelectorAll(".strike");
            document.querySelector("#activeTask").innerHTML = tasks.length-numberOfCompletedTasks.length+" Active";
            document.querySelector(".completed").innerHTML = numberOfCompletedTasks.length+"/"+tasks.length;
            document.querySelector(".total").innerHTML = tasks.length;

            // Progress Bar Animation
            const progressBar =
            document.querySelector(".surge");
            const progressBarLogic =
            (numberOfCompletedTasks.length/tasks.length)*100;
            progressBar.style.width = `${progressBarLogic}%`;
        } else{
            const numberOfCompletedTasks =
            taskContainer.querySelectorAll(".strike");
            document.querySelector("#activeTask").innerHTML = tasks.length-numberOfCompletedTasks.length+" Active";
            document.querySelector(".completed").innerHTML = numberOfCompletedTasks.length+"/"+tasks.length;
            document.querySelector(".total").innerHTML = tasks.length;

            // Progress Bar Animation
            const progressBar =
            document.querySelector(".surge");
            const progressBarLogic =
            (numberOfCompletedTasks.length/tasks.length)*100;
            progressBar.style.width = `${progressBarLogic}%`;
        }
        });

        // Delete button animations on Copy of addedTask Div
        const deleteHover =
        newTask.querySelector(".dCover");
        deleteHover.addEventListener('mouseenter', ()=>{
        deleteHover.classList.add("hover");
        taskContainer.querySelector(".delete").classList.add("hover");
        newTask.querySelector(".delete").src = "./documents/delete 2.svg";
});
        deleteHover.addEventListener('mouseleave', ()=>{
        deleteHover.classList.remove("hover");
        taskContainer.querySelector(".delete").classList.remove("hover");
        newTask.querySelector(".delete").src = "./documents/delete.svg";
});
        // Delete function
        newTask.querySelector(".dCover").addEventListener('click', ()=>{
        savedTask.splice(index, 1);
        localStorage.setItem("tasks", JSON.stringify(savedTask));
        setTimeout(()=>{
        newTask.style.transform = "scale(0.8)";
        }, 200);
        setTimeout(()=>{
            newTask.remove();
        }, 300);
        newTask.querySelector(".dCover").style.transform = "scale(0.9)";
        newTask.querySelector(".delete").style.transform = "scale(0.9)";
        setTimeout(()=>{
            newTask.querySelector(".dCover").style.transform = "scale(1)";
            newTask.querySelector(".delete").style.transform = "scale(1)";
        }, 100);

        // Default display after all tasks are deleted
        setTimeout(()=>{
        const tasks =
        Array.from(taskContainer.querySelectorAll(".addedTask")).slice(1);
        // Counting Tasks after deleting tasks
        const completedTasks =
        newTask.querySelector(".taskText").classList.contains("strike");
        if(completedTasks){
            const numberOfCompletedTasks =
            taskContainer.querySelectorAll(".strike");
            document.querySelector("#activeTask").innerHTML = tasks.length-numberOfCompletedTasks.length+" Active";
            document.querySelector(".completed").innerHTML = numberOfCompletedTasks.length+"/"+tasks.length;
            document.querySelector(".total").innerHTML = tasks.length;

            // Progress Bar Animation
            const progressBar =
            document.querySelector(".surge");
            const progressBarLogic =
            (numberOfCompletedTasks.length/tasks.length)*100;
            progressBar.style.width = `${progressBarLogic}%`;
        } else{
            const numberOfCompletedTasks =
            taskContainer.querySelectorAll(".strike");
            document.querySelector("#activeTask").innerHTML = tasks.length-numberOfCompletedTasks.length+" Active";
            document.querySelector(".completed").innerHTML = numberOfCompletedTasks.length+"/"+tasks.length;
            document.querySelector(".total").innerHTML = tasks.length;

            // Progress Bar Animation
            const progressBar =
            document.querySelector(".surge");
            const progressBarLogic2 =
            (numberOfCompletedTasks.length)*100;
            progressBar.style.width = `${progressBarLogic2}%`;
        }
    if(tasks.length === 0){
        footerText.style.display = "block";
        document.querySelector(".cover").style.height = "57vh";
        // Progress Bar Animation
            const progressBar =
            document.querySelector(".surge");
            progressBar.style.width = "0%";
    }
    }, 300);
    });
        taskContainer.appendChild(newTask);
        }

itask.addEventListener("submit", (event)=>{
    event.preventDefault();
    let empty = field.value.trim();
    if(empty === ""){
        return;
    } else{
        // Add task to array
        savedTask.push({
            text: empty,
            completed: false
        });
        // Save array to localStorage
        localStorage.setItem("tasks", JSON.stringify(savedTask));

        // Display task
        createTask(savedTask[savedTask.length - 1], savedTask.length - 1);
        // Reset Input from form
        itask.reset();
  }
});

        // Categorizing Tasks

        // All Tasks
        realTemplate.style.display = "none";
        defaultSelector2[0].addEventListener('click', ()=>{

            // Checking if All tasks is being focused on
        if(defaultSelector2[0].classList.contains("default")){
            itask.addEventListener("submit", ()=>{
            const clonedTasks = 
            Array.from(taskContainer.querySelectorAll(".addedTask")).slice(1);
            clonedTasks.forEach((task)=>{
                task.style.display = "flex";
        });
            });
        } else{
            console.log("Not focused");
        }
            // Display Category of All tasks
            const clonedTasks = 
            Array.from(taskContainer.querySelectorAll(".addedTask")).slice(1);
            clonedTasks.forEach((task)=>{
               task.style.display = "flex";
                // Display category of All tasks after completing some tasks
            const completedTask =
               task.querySelector(".checkk");
               completedTask.addEventListener('click', ()=>{
                    task.style.display = "flex";
               });
            });
        });
        // Active Tasks
        defaultSelector2[1].addEventListener('click', ()=>{

            // Checking if Active tasks is being focused on
        if(defaultSelector2[1].classList.contains("default")){
            itask.addEventListener("submit", ()=>{
            const clonedTasks = 
            Array.from(taskContainer.querySelectorAll(".addedTask")).slice(1);
            clonedTasks.forEach((task)=>{
                task.style.display = "flex";
        });
            });
        } else{
            console.log("Not focused");
        }
            // Display Category of Active tasks after adding tasks
            const clonedTasks = 
            Array.from(taskContainer.querySelectorAll(".addedTask")).slice(1);
            clonedTasks.forEach((task)=>{
                itask.addEventListener("submit", ()=>{
                task.style.display = "flex";
                const category =
                task.querySelector(".taskText").classList.contains("strike");
                if(category){
                    task.style.display = "none";
                }
            });
            // Display category of Completed tasks
            const completedTask =
               task.querySelector(".checkk");
               completedTask.addEventListener('click', ()=>{
                const category =
                task.querySelector(".taskText").classList.contains("strike");
                if(category){
                    task.style.display = "none";
                } else{
                    task.style.display = "flex";
                }
               });
               // Display category of Active tasks
                const category =
                task.querySelector(".taskText").classList.contains("strike");
                    if(category){
                    task.style.display = "none";
                } else{
                    task.style.display = "flex";
                }
            });
        });
        // Completed Tasks
        defaultSelector2[2].addEventListener('click', ()=>{

            // Checking if Completed tasks is being focused on
        if(defaultSelector2[2].classList.contains("default")){
            itask.addEventListener("submit", ()=>{
            const clonedTasks = 
            Array.from(taskContainer.querySelectorAll(".addedTask")).slice(1);
            clonedTasks.forEach((task)=>{
                task.style.display = "none";
        });
            });
        } else{
            console.log("Not focused");
        }
            // Display Category of Completed tasks after adding tasks
            const clonedTasks = 
            Array.from(taskContainer.querySelectorAll(".addedTask")).slice(1);
            clonedTasks.forEach((task)=>{
                itask.addEventListener("submit", ()=>{
                task.style.display = "none";
                const category =
                task.querySelector(".taskText").classList.contains("strike");
                if(category){
                    task.style.display = "flex";
                }
            });
            // Display category of Active tasks
            const completedTask =
               task.querySelector(".checkk");
               completedTask.addEventListener('click', ()=>{
                task.querySelector(".taskText").classList.contains("strike");
                    if(category){
                    task.style.display = "none";
                } else{
                    task.style.display = "flex";
                }
               });
               // Display category of Completed tasks
                const category =
                task.querySelector(".taskText").classList.contains("strike");
                    if(category){
                    task.style.display = "flex";
                } else{
                    task.style.display = "none";
                }
            });
        });

        // Add Task button animation
        const shrink =
        document.querySelector(".addTask");
        shrink.addEventListener('click', ()=>{
            shrink.classList.add("shrink");
            setTimeout(()=>{
              shrink.classList.remove("shrink");  
            }, 100);
        });

        // Action button animations
        const hover =
        document.querySelectorAll(".action");
        hover.forEach((hoverr)=>{
             hoverr.addEventListener('mouseenter', ()=>{
                if(hoverr.classList.contains("default")){
                hoverr.classList.remove("hoverr");
            } else{
                hoverr.classList.add("hoverr");
            }
        });
        });
        hover.forEach((hoverr)=>{
            hoverr.addEventListener('mouseleave', ()=>{
                hoverr.classList.remove("hoverr");
        });
        });

        // Nav bar button Animations
        const navBars =
        document.querySelectorAll(".navBars");
        const navCover =
        document.querySelector(".navCover");
            navCover.addEventListener('mouseenter', ()=>{
                navBars[0].style.backgroundColor = "rgba(12, 77, 199, 0.86)";
                navBars[1].style.backgroundColor = "rgba(12, 77, 199, 0.86)";
                navBars[2].style.backgroundColor = "rgba(12, 77, 199, 0.86)";
            });
            navCover.addEventListener('mouseleave', ()=>{
                navBars[0].style.backgroundColor = "rgba(0, 0, 0, 0.5)";
                navBars[1].style.backgroundColor = "rgba(0, 0, 0, 0.5)";
                navBars[2].style.backgroundColor = "rgba(0, 0, 0, 0.5)";
            });
            navCover.addEventListener('click', ()=>{
                navCover.style.transform = "scale(0.95)";
                setTimeout(()=>{
                    navCover.style.transform = "scale(1)";
                }, 100);
                setTimeout(()=>{
                document.querySelector(".nav").classList.add("show");
                }, 200);
                setTimeout(()=>{
                    // Nav bar logic after animations
                const navLogic =
                document.querySelector(".nav");
                console.log(navLogic.classList.contains("show"));
                if(navLogic.classList.length === 2){
                document.querySelector(".backgroundTask").style.width = "100%";
                document.querySelector(".backgroundTask").style.marginLeft = "0";
                } /*else{
                document.querySelector(".backgroundTask").style.width = "75%";
                document.querySelector(".backgroundTask").style.marginLeft = "27.5%";
                }*/
                // document.querySelector(".mainHeading").style.display = "flex";
                // document.querySelector(".textContainer").style.left = "65%";
                }, 300);
            });

            // Nav bar2 button Animations
        const navBars2 =
        document.querySelectorAll(".navBars2");
        const navCover2 =
        document.querySelector(".navCover2");
            navCover2.addEventListener('mouseenter', ()=>{
                navBars2[0].style.backgroundColor = "rgba(12, 77, 199, 0.86)";
                navBars2[1].style.backgroundColor = "rgba(12, 77, 199, 0.86)";
                navBars2[2].style.backgroundColor = "rgba(12, 77, 199, 0.86)";
            });
            navCover2.addEventListener('mouseleave', ()=>{
                navBars2[0].style.backgroundColor = "rgba(0, 0, 0, 0.5)";
                navBars2[1].style.backgroundColor = "rgba(0, 0, 0, 0.5)";
                navBars2[2].style.backgroundColor = "rgba(0, 0, 0, 0.5)";
            });
            navCover2.addEventListener('click', ()=>{
                navCover2.style.transform = "scale(0.95)";
                setTimeout(()=>{
                    navCover2.style.transform = "scale(1)";
                }, 100);
                setTimeout(()=>{
                document.querySelector(".nav").classList.remove("show");
                 }, 200);
                setTimeout(()=>{
                    // document.querySelector(".mainHeading").style.display = "none";
                    // Nav bar logic after animations
                const navLogic =
                document.querySelector(".nav");
                console.log(navLogic.classList.contains("show"));
                if(navLogic.classList.length === 2){
                document.querySelector(".backgroundTask").style.width = "100%";
                document.querySelector(".backgroundTask").style.marginLeft = "0";
                } /*else{
                document.querySelector(".backgroundTask").style.width = "75%";
                document.querySelector(".backgroundTask").style.marginLeft = "27.5%";
                document.querySelector(".textContainer").style.left = "33%";
                }*/
                }, 350);
            });

            // Greetings and Date Logic
            const now =
            new Date();
            const date =
            now.getDate();
            const day =
            now.getDay();
            const month =
            now.getMonth();
            const year =
            now.getFullYear();
            const hours =
            now.getHours();

            const days = [
                "Sunday",
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday"
            ];
            const months = [
                "January", "February", "March",
                "April", "May", "June",
                "July", "August", "Sepetember",
                "October", "November", "December"
            ];
            const myGreeting =
            document.querySelector(".greeting");
            if(hours <= 11){
                myGreeting.textContent = "Good Morning";
            } else if(hours >=12 && hours<= 16){
                myGreeting.textContent = "Good Afternoon";
            } else if(hours >=17 && hours <20){
                myGreeting.textContent = "Good Evening";
            } else{
                myGreeting.textContent = "Good Night";
            }
            const myDate =
            document.querySelector(".date");
            myDate.textContent = `${days[day]}, ${months[month]} ${date}, ${year}`;

            // Restore tasks after refresh
            savedTask.forEach((task, index)=>{
                createTask(task, index);
            });
