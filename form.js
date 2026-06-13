const form = document.getElementById("form")
const firstName = document.getElementById("inputFirstname4");
const lastName = document.getElementById("inputLastname")
const email = document.getElementById("inputEmail")
const gridCheck = document.getElementById("gridCheck")
const generalEnquiry = document.getElementById("generalEnquiry")
const supportRequest = document.getElementById("supportRequest")
const firstNameError = document.getElementById("firstNameError")
const lastNameError = document.getElementById("lastNameError")
const emailError = document.getElementById("emailError")
const consentErrorMsg = document.getElementById("consentErrorMsg")
const successAlert = document.getElementById("successAlert")
const queryTypeError = document.getElementById("queryTypeError")
const message = document.getElementById("floatingTextarea2")

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (firstName.value.trim() === "") {
    firstNameError.style.display = "block"
  } else {
    firstNameError.style.display = "none"
  }
  if (lastName.value.trim() === "") {
    lastNameError.style.display = "block"
  } else {
    lastNameError.style.display = "none"
  }
  if (email.value.trim() === "") {
    emailError.style.display = "block"
  } else {
    emailError.style.display = "none"
  }
  if (!generalEnquiry.checked && !supportRequest.checked) {
    queryTypeError.style.display = "block"
  }else {
    queryTypeError.style.display = "none"
  }
  if (!gridCheck.checked) {
    consentErrorMsg.style.display = "block"
  } else {
    consentErrorMsg.style.display = "none"
  }
  if(firstName.value && lastName.value && email.value && !generalEnquiry.checked && !supportRequest.checked && !gridCheck.checked === ""){
    successAlert.style.display = "block"
  }
  const userData = {
    firstName: inputFirstname4.value,
    lastName: inputLastname.value,
    email: inputEmail.value,
    gridCheck: gridCheck.value,
    generalEnquiry: generalEnquiry.value,
    supportRequest: supportRequest.value,
    message: floatingTextarea2.value,
  }
    localStorage.setItem("userProfile", JSON.stringify(userData));

form.reset()
})


