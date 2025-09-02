const jokeContainer = document.querySelector('.joke-body');
const jokeButton = document.querySelector('#joke-btn');

jokeButton.addEventListener('click',()=>{
    jokeContainer.innerHTML = "Loading...";
    const config = { headers: { Accept: 'application/json' } };
    fetch('https://icanhazdadjoke.com/', config)
    .then(response=>{
        if(!response.ok) { throw new Error(`Error with status code ${response.status}`)};
        return response.json();
    }).then(data=>{
        jokeContainer.innerHTML = data.joke;
    })
    .catch(error => {
    console.error('Fetch error:', error);
  });
})

