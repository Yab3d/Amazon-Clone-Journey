const xhr= new XMLHttpRequest();

xhr.addEventListener('load',()=>{//load means the respnese has loaded
   console.log(xhr.response);
});
xhr.open('GET','https://supersimplebackend.dev');
xhr.send();//asynchronus code:it doesnt wait to finsh


xhr.response//not asynchronus