function eventLoop() {
  let block = document.querySelector('.block');
  setTimeout(() => {
    console.log('задача 1');
    Promise.resolve().then(() => {
      console.log('микрозадача 1');
    })
    block.style.backgroundColor = "rgb(12, 232, 115)";
  })
  setTimeout(() => {
    console.log('задача 2');
    Promise.resolve().then(() => {
      console.log('микрозадача 2');
    })
    Promise.resolve().then(() => {
      console.log('микрозадача 3');
    })
  })

  setTimeout(() => {
    console.log('задача 3');
    Promise.resolve().then(() => {
      console.log('микрозадача 4');
    })
    block.innerHTML += 'рендер'; //рендер задача
  })
}
eventLoop()