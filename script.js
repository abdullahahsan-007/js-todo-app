
    let list = [];
    

   window.onload = function () {
        const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
        list = savedTodos;
        
        savedTodos.forEach(value => {
          renderTodo(value);
          
        });
      };

    function todo() {

      const todo = document.getElementById('task')
      var value = todo.value.trim();

      if (value === "") {
        alert("enter value");
        return;
      }

      

        list.push(value);
        localStorage.setItem("todos", JSON.stringify(list));
        renderTodo(value);
        
        todo.value = ""   
    
          }

          function renderTodo(value) {
            const container = document.createElement('div');
        container.setAttribute('class', 'containerjs');

        const divButton = document.createElement('div');
        divButton.classList.add('btn-cont')
        const newitem = document.createElement('div');
        newitem.classList.add('todoitem');

        const del = document.createElement('button');
        del.classList.add('del-btn')
        const update = document.createElement('button');
        update.classList.add('update-btn')




        newitem.textContent = value
        del.textContent = "delete";
        update.textContent = "update";

        divButton.appendChild(update);
        divButton.appendChild(del);
        container.appendChild(newitem);
        container.appendChild(divButton);

        document.getElementById('showtodo').appendChild(container);


        update.onclick = function () {

         const index = list.indexOf(newitem.textContent)

          const newval = document.createElement('textarea');
          newval.value = newitem.textContent;
          newval.rows = 4;
          newval.cols = 80;
          newval.style.border = 'solid 1px rgb(182, 181, 181)';



          const save = document.createElement('button');
          save.textContent = "save";




          container.replaceChild(newval, newitem);
          divButton.replaceChild(save, update);
          save.classList.add('save-btn');

          save.onclick = () => {


            var value = newval.value;

            if (index !== -1) {

              list[index] = value;
            }


            localStorage.setItem("todos", JSON.stringify(list))

            newitem.textContent = value;
            container.replaceChild(newitem, newval);
            divButton.replaceChild(update, save);
          // console.log(list);

          }

        };
        del.onclick = () =>
        {
          const index = list.indexOf(newitem.textContent);
          if (index !== -1) {
            list.splice(index, 1);
            localStorage.setItem("todos", JSON.stringify(list));
          }
          container.remove();
          // console.log(list);
        } 
          }

