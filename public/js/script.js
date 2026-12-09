// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()

//adding event listner to diplay tax button
const displayTaxButton=document.getElementById("switchMdLabel");
if(displayTaxButton){
  displayTaxButton.addEventListener("click",()=>{
  let tax=document.getElementsByClassName("tax-info");
  for(let info of tax){
    if(info.style.display==="inline"){
      info.style.display="none";
    }else{
      info.style.display="inline";
    }
  }
});
}