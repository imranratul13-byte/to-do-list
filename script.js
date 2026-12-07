 function adsTask() {
            const input = document.getElementById("taskInput");
            const tasktext = input.value.trim();
            if (tasktext==="") return;
            const  li= document.createElement("li");
            li.textContent = tasktext; 

            li.addEventListener("click",function(){
                li.classList.toggle("completed")
             });
            
            const delBtn = document.createElement("button")
            delBtn.textContent = "X"
            delBtn.className="delete-btn";
            delBtn.onclick=function(){
                li.remove();
            };

            li.appendChild(delBtn);
            document.getElementById("taskList").appendChild(li)

            input.value="";

        };