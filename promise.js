/*
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("found data");
  }, 2000);
});

promise.then((result) => {
  console.log(result);
});*/
// using handle and catch
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("data not found something went wrong");
  }, 2000);
});

promise.then((result) => {
  console.log(result);
})
.catch

