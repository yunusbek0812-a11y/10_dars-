// Namuna 
// const elLit = document.querySelector(".list")

// const request = new XMLHttpRequest()
// request.open("GET", "https://restcountries.com/v3.1/name/uzbekistan")
// request.send()

// request.addEventListener("load", function (evt) {
//     let [result] = JSON.parse(request.responseText)
//   console.log(result)

//   let html = `
//   <article>
//     <img src="${result.flags.svg}" alt= "" width = "400" height = 200">
//     <h4>${result.name.official}</h4>
//     <p>region: ${result.region}</p>
//   </article>
//   `

//   elList.insertAdjacentHTML("beforeend", html)
// })

// Posts
const elList = document.querySelector(".list");

fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "GET"
})
.then((res) => res.json())
  .then((data) => renderCountries(data))
  .catch((error) => alert(error))

  function renderCountries(data){
    data.forEach((country) => {
    console.log(data);

      let html = `
  <div class="w-25">
    <img src="https://picsum.photos/280/320" alt="" width="280" height="320">
    <h4>${country.title}</h4>
    <p>${country.body}</p>
    <span><b>ID:</b> ${country.id}</span><br>
    <span><b>User ID:</b> ${country.userId}</span>
  </div>
`
      elList.insertAdjacentHTML("beforeend", html)
    })
  }

// comments
fetch("https://jsonplaceholder.typicode.com/comments", {
  method: "GET"
})
.then((res) => res.json())
  .then((data) => renderComments(data))
  .catch((error) => alert(error))

  function renderComments(data){
    data.forEach((comments) => {
    console.log(data);

let comments = `
  <div class="w-25">
   <img src="https://picsum.photos/280/320" alt="" width="280" height="320">
    <h4>${comments.name}</h4>
    <p>${comments.body}</p>
    <span><b>Post ID:</b> ${comments.postId}</span><br>
    <span><b>ID:</b> ${comments.id}</span><br>
    <span><b>Email:</b> ${comments.email}</span>
  </div>
`
      elList.insertAdjacentHTML("beforeend", comments)
    })
  }

// albums
fetch("https://jsonplaceholder.typicode.com/albums",{
  method: "GET"
})
.then((res) => res.json())
.then((data) => renderAlbums(data))
.catch((error) => alert(error))

function renderAlbums(data){
  data.forEach((Albums) =>{
    console.log(data);

  let albums = `
  <div class="w-25 mb-4">
    <img src="https://picsum.photos/280/320" alt="" width="280" height="320">
    <div><b>User ID:</b> ${Albums.userId}</div>
    <div><b>ID:</b> ${Albums.id}</div>
    <h4>${Albums.title}</h4>
  </div>
`
     elList.insertAdjacentHTML("beforeend", albums)
  })
}

// phots
fetch("https://jsonplaceholder.typicode.com/photos", {
  method: "GET",
})
  .then((res) => res.json())
  .then((data) => renderPhotos(data))
  .catch((error) => alert(error));

function renderPhotos(data) {
  data.forEach((photo) => {
    let item = `
      <div class="w-25 p-3">
       <img src="https://picsum.photos/280/320" alt=""
        <img src="${photo.thumbnailUrl}"alt="photo"width="280"height="280style="border-radius: 10px;">
        <div><b>Album ID:</b> ${photo.albumId}</div>
        <div><b>ID:</b> ${photo.id}</div>
        <div><b>Title:</b> ${photo.title}</div>
        <div>
          <b>URL:</b> 
          <a href="${photo.url}" target="_blank">${photo.url}</a>
        </div>
        <div>
          <b>Thumbnail URL:</b> 
          <a href="${photo.thumbnailUrl}" target="_blank">${photo.thumbnailUrl}</a>
        </div>
      </div>
    `;
    elList.insertAdjacentHTML("beforeend", item);
  });
}

// todos 
fetch("https://jsonplaceholder.typicode.com/todos",{
  method: "GET"
})
.then((res) => res.json())
.then((data) => renderTodos(data))
.catch((error) => alert(error));

function renderTodos(data){
  data.forEach((todo) => { 
    let toddo = `
      <div class="w-25 card p-2 mb-3">
        <img src="https://picsum.photos/280/320" alt="" class="w-100">
        <h5>${todo.title}</h5>
        <p><b>User ID:</b> ${todo.userId}</p>
        <p><b>ID:</b> ${todo.id}</p>
        <p><b>Completed:</b> ${todo.completed }
      </div>
    `;
    elList.insertAdjacentHTML("beforeend", toddo);
  });
}


// user
fetch("https://jsonplaceholder.typicode.com/users",{
  method: "GET"
})
.then((res) => res.json())
.then((data) => renderUser(data))
.catch((error) => alert(error));

function renderUser(data){
  data.forEach((user) => { 
    let userr = `
      <div class="w-25 card p-2 mb-3">
        <img src="https://picsum.photos/280/320" alt="" class="w-100">
         <h4>${user.name}</h4>
    <p><b>Username:</b> ${user.username}</p>
    <p><b>Email:</b> ${user.email}</p>

    <h5>Address</h5>
    <p><b>Street:</b> ${user.address.street}</p>
    <p><b>Suite:</b> ${user.address.suite}</p>
    <p><b>City:</b> ${user.address.city}</p>
    <p><b>Zipcode:</b> ${user.address.zipcode}</p>
    <p><b>Geo:</b> Lat ${user.address.geo.lat}, Lng ${user.address.geo.lng}</p>

    <p><b>Phone:</b> ${user.phone}</p>
    <p><b>Website:</b> ${user.website}</p>

    <h5>Company</h5>
    <p><b>Name:</b> ${user.company.name}</p>
    <p><b>CatchPhrase:</b> ${user.company.catchPhrase}</p>
    <p><b>BS:</b> ${user.company.bs}</p>
      </div>
    `;
    elList.insertAdjacentHTML("beforeend", userr);
  });
}