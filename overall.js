// function getUsers()
// {
//     return [
//         {username:"John", email:"john@gmail.com"},
//         {username:"Jane", email:"jane@gmail.com"},
//         {username:"smith", email:"smith@gmail.com"}
//     ]
// }

// function findUser(username)
// {
//     const users = getUsers()
//     const user = users.find(user => user.username===username)
//     return `Name: ${user.username}, Email:${user.email}`
// }

// console.log(findUser("smith"))

function findUsers()
{
    let users = []
    setTimeout(()=>{
        callback(users = [{username:"John", email:"john@gmail.com"},
       {username:"Jane", email:"jane@gmail.com"},
       {username:"smith", email:"smith@gmail.com"}])
    }, 1000)
    return users
}

function findUser(username)
{
    return findUsers().find(user=>user.username===username)
}
setTimeout(()=>{
    console.log(findUser("John"));
}, 2000)