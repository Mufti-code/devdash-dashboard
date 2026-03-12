const notes = document.getElementById("notes")

notes.value = localStorage.getItem("notes") || ""

notes.oninput = () => {

localStorage.setItem("notes",notes.value)

}