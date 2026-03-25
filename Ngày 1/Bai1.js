let titleFilm = document.getElementById("title");
let describeFilm = document.getElementById("describe");
let btnSave = document.getElementsByClassName("btn-save")[0];
let btnDelete = document.getElementsByClassName("btn-delete")[0];
let h2 = document.getElementsByTagName("h2")[0];
let film = localStorage.getItem("movieWishList");
let app = document.getElementsByClassName("app")[0];
let allFilm = JSON.parse(film) || [];
let container = document.createElement("div");
app.appendChild(container);
const addMovies = () => {
    let newObject = {};
    newObject.id = Date.now();
    newObject.title = titleFilm.value;
    newObject.describe = describeFilm.value;
    allFilm.push(newObject);
    localStorage.setItem("movieWishList", JSON.stringify(allFilm));
    renderMovies();
    titleFilm.value = "";
    describeFilm.value = "";
}
const renderMovies = () => {
    h2.innerText = `Danh sách của bạn (${allFilm.length})`
    let now = new Date();
    container.innerHTML="";
    allFilm.forEach((element) => {
        let div = document.createElement("div");
        div.innerHTML = `<div class="movie-card">
    <div class="card-header">
        <span class="icon">🎥</span>
        <button class="btn-close">×</button>
    </div>

    <h3>${element.title}</h3>
    <p class="category">${element.describe}</p>
    <p class="time">Lưu lúc: ${now.getHours()}:${now.getMinutes()}:${now.getSeconds()} ${now.getDate()}/${now.getMonth()+1}/${now.getFullYear()}</p>
</div>`
container.appendChild(div);
    });
}
const deleteMovies = () => {
    localStorage.removeItem("movieWishList");
    allFilm = [];
    renderMovies();
}
btnSave.addEventListener("click", addMovies);
btnDelete.addEventListener("click" ,deleteMovies);
renderMovies();