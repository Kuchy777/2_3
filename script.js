(function() {
  const example = document.getElementById('example')
  const cw1 = document.getElementById('cw1')
  const cw2 = document.getElementById('cw2')
  const cw3 = document.getElementById('cw3')
  const answer = document.getElementById('answer')

  example.addEventListener("click", function() {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(array => {
        console.log(array)
        answer.innerHTML = JSON.stringify(array);
      })
  })
  //zmienione
  cw1.addEventListener("click", function() {

    answer.innerHTML = 'Loading...'
    fetch('https://my-json-server.typicode.com/Kuchy777/2_3/posts')
      .then(response => response.json())
      .then(array => {
        let html = '';
        array.forEach(element => {
          html += `<h3>${element.title}</h3>`;
        })
        answer.innerHTML = html;
        console.log(array)
      })
  })

  cw2.addEventListener("click", function() {
    answer.innerHTML = "Loading…";
    alert('Loading...')
    fetch('https://jsonplaceholder.typicode.com/posts/1 ')
      .then(response => response.json())
      .then(post => {
        html = `<h3>${post.title}</h3> <div>${post.body}</div>`
        answer.innerHTML = html;
        console.log(post)
      })
  })

  cw3.addEventListener("click", function() {
    answer.innerHTML = "Processing…";
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title: "Nowy post",
        body: "Treść nowego posta",
        userId: 1
      })
    })
      .then(response => response.json())
      .then(data => {
        answer.innerHTML = `Dodano nowy post o ID = ${data.id}`;
        console.log(data)
      })

  })


  //https://github.com/Kuchy777/2_3/blob/main/db.json
})();
