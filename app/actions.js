// "use server"

// let users = [];

// export async function addUser(name) {
//   users.push(name);
// }

// export async function getUsers() {
//   return users;
// }

// export async function deleteUser(name) {
//   users = users.filter(u => u !== name);
// }

// export async function updateUser(oldName, newName) {
//   const index = users.findIndex(u => u === oldName);

//   if (index !== -1) {
//     users[index] = newName;
//   }
// }

"use server"

let users = [];
 
export async function addUser(name) {
    users.push(name)
}

export async function getUsers() {
    return users;
}
 export async function deleteUser(name) {
    users = users.filter(u => u!== name);
 }

 export async function updateUser(oldName,newName) {

    const index = users.findIndex(u => u=== oldName)
    if(index !== -1){
        users[index] = newName
    }
 }