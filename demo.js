function load(url)
{
    return new Promise((resolve, reject)=>{
        const request = new XMLHttpRequest();
        request.onreadystatechange = function()
        {
            if(this.readyState === 4 && this.status === 200)
            {
                resolve(this.response);
            }
            else{
                reject(this.status)
            }
        };
        request.open('GET', url, true);
        request.send();
    })
}

const url = 'https://www.javascripttutorial.net/sample/promise/api.json';
const btn = document.getElementById('btnGet');
const message = document.getElementById('message');

btn.addEventListener('click', ()=>{
    load(url)
    .then((response)=>{
        const data = JSON.parse(response);
        message.innerHTML = `Name: ${data.name}<br>Email: ${data.email}`;

    })
    .catch((error)=>{
         message.innerHTML = `Error: ${error}`;
    })
})
