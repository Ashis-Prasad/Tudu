let clearall=document.querySelectorAll(".clearall");

let input_for_task=document.querySelector("#input_for_task");

let btn_to_add=document.querySelector("#btn_to_add");

let paper=document.querySelector("#paper1");

function add_items(){
    if(input_for_task.value!=""){
        let list_item=document.createElement("div");

        let list_item_task=document.createElement("span");

        list_item_task.classList.add("task_item_styling");

        let list_item_task_words_element=document.createElement("span");

        list_item_task_words_element.classList.add("list_item_task_words_element_styling")

        let list_item_task_toggle=document.createElement("input");

        list_item_task_toggle.setAttribute("type","checkbox");

        list_item_task_toggle.classList.add("radio_btn_styling")

        let list_item_task_words=document.createElement("label");

        list_item_task_words.classList.add("task_item_words_styling");

        list_item_task_remove_icon=document.createElement("i");

        list_item_task_remove_icon.classList.add("fa-solid", "fa-trash","task_item_remove_icon");

        list_item_task_words.innerText=input_for_task.value;

        paper.appendChild(list_item);

        list_item.appendChild(list_item_task);

        list_item_task.appendChild(list_item_task_words_element);

        list_item_task_words_element.appendChild(list_item_task_toggle);

        list_item_task_words_element.appendChild(list_item_task_words);

        list_item_task.appendChild(list_item_task_remove_icon);

        input_for_task.value="";

        list_item_task_remove_icon.addEventListener("click",()=>{
        list_item.remove();
        });

        list_item_task_toggle.addEventListener("click",()=>{
            if(list_item_task_toggle.checked){
                list_item_task_words.style.textDecoration="line-through";
            }
            else{
                list_item_task_words.style.textDecoration="none";
            }
        });
    }
    else{
        input_for_task.placeholder="Write Something first!";
    }
};

btn_to_add.addEventListener("click",add_items);

input_for_task.addEventListener("keydown", (event)=>{

    if(event.key==="Enter"){
        add_items();
    }

});

clearall.forEach((Element) => {
    Element.addEventListener("click",()=>{
        paper.innerHTML="";
    })
});