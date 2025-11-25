function getUsers()
{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve([
                {username: "Doe", email: "doe@example.com"},
                {username: "John", email: "john@example.com"},
                {username: "Jane", email: "jane@example.com"}
            ])
        }, 1000)
    })
}

getUsers().then(users => {
    console.log(users)
})