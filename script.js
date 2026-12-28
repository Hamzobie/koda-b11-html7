const calButton = document.querySelectorAll("button")
const result = document.querySelector("h2")


calButton.forEach((btn)=>{
    btn.addEventListener("click",function(button){
        const press = button.target.textContent
        if(result.textContent === "0" && !isNaN(press)){
            result.textContent = press
        }else{
            if(press === "AC"){
                result.textContent = 0
            }else if(press === "+-"){
                if(result.textContent[0]== "-"){
                    result.textContent = result.textContent.slice(1,result.length)
                }else if(!isNaN(result.textContent)){
                    result.textContent = "-"+result.textContent
                }
            }else if(press === "Del" && result.textContent.length > 1){
                result.textContent = result.textContent.slice(0,-1)
            }else if(press == "="){
                result.textContent = eval(result.textContent)
            }else if(press == "%"){
                result.textContent = eval(result.textContent)/100
            }else if(press !== "Del" ){
                result.textContent += press
            }
        }
    })
})