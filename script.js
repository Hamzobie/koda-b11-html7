const calButton = $("button")
const result = $("h2")


calButton.each(function(){
    const btn = $(this)
    btn.on("click", function(){
        const press = btn.text()
        if(result.text() === "0" && !isNaN(press)){
            result.text(press)
        }else{
           if(press === "AC"){
                result.text("0")
            }else if(press === "+-"){
                if(result.text()[0]== "-"){
                    result.text(result.text().slice(1,result.text().length))
                }else if(!isNaN(result.text())){
                    result.text("-"+result.text())  
                }
            }else if(press === "Del" && result.text().length > 0){
                if(result.text().length>1){
                    result.text(result.text().slice(0,-1))
                }else if(result.text().length === 1){
                    result.text("0")
                }
            }else if(press == "="){
                result.text(eval(result.text()))
            }else if(press == "%"){
                result.text(eval(result.text())/100)
            }else if(press !== "Del" ){
                result.text(result.text()+press)
            } 
        }
    })
})



// const calButton = document.querySelectorAll("button")
// const result = document.querySelector("h2")


// calButton.forEach((btn)=>{
//     btn.addEventListener("click",function(button){
//         const press = button.target.textContent
//         if(result.textContent === "0" && !isNaN(press)){
//             result.textContent = press
//         }else{
//             if(press === "AC"){
//                 result.textContent = 0
//             }else if(press === "+-"){
//                 if(result.textContent[0]== "-"){
//                     result.textContent = result.textContent.slice(1,result.length)
//                 }else if(!isNaN(result.textContent)){
//                     result.textContent = "-"+result.textContent
//                 }
//             }else if(press === "Del" && result.textContent.length > 0){
//                 if(result.textContent.length>1){
//                     result.textContent = result.textContent.slice(0,-1)
//                 }else if(result.textContent.length === 1){
//                     result.textContent = 0
//                 }
//             }else if(press == "="){
//                 result.textContent = eval(result.textContent)
//             }else if(press == "%"){
//                 result.textContent = eval(result.textContent)/100
//             }else if(press !== "Del" ){
//                 result.textContent += press
//             }
//         }
//     })
// })