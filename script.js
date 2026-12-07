const workers = [
    {
        firstName:'lola',
        lastName: 'Ade',
        Email:'Adelola@gmail.com',
        age: 25 ,
        salary:50000,

    },
    {
         firstName:'ola',
        lastName: 'tolu',
        Email:'Toluola@gmail.com',
        age: 53 ,
        salary:500000,

    },
    {
         firstName:'peculiar',
        lastName: 'adeola',
        Email:'peculiaradeola@gmail.com',
        age: 53 ,
        salary:500000,

    },
  {
    firstName: 'chinedu',
    lastName: 'okafor',
    Email: 'chineduokafor@gmail.com',
    age: 34,
    salary: 350000,
  },
  {
    firstName: 'aminat',
    lastName: 'bello',
    Email: 'aminatbello@gmail.com',
    age: 41,
    salary: 450000,
  },
  {
    firstName: 'tunde',
    lastName: 'bakare',
    Email: 'tundebakare@gmail.com',
    age: 29,
    salary: 280000,
  },{
    firstName: 'biolu',
    lastName: 'funmi',
    Email: 'biolufunmi@gmail.com',
    age: 26,
    salary: 300000,
  },
  {
    firstName: 'ngozi',
    lastName: 'eze',
    Email: 'ngozieze@gmail.com',
    age: 47,
    salary: 620000,
  },
  {
    firstName: 'ibrahim',
    lastName: 'musa',
    Email: 'ibrahimmusa@gmail.com',
    age: 38,
    salary: 400000,
  },
 {
         firstName:'emmanuel',
        lastName: 'oye',
        Email:'emmanueloye@gmail.com',
        age: 35 ,
        salary:100000,

    },
    {
         firstName:'temi',
        lastName: 'tope',
        Email:'temitope@gmail.com',
        age: 27 ,
        salary:200000,

    }
];
// const displayWorkers=() =>{
//     for(let i=0; i<= workers.length; i++){
//         display.innerHTML+= `
//                  <tr>
//             <th>First Name</th>
//             <th>Last Name</th>
//             <th>Email</th>
//             <th>Age</th>
//             <th>Salary</th>
//         </tr>
//         `
//     } 
// } 


const displayworks=(list=workers) =>{
display.innerHTML =''

    list.map((item,i) =>{
        display.innerHTML += `
            <tr>
   <td>${i+1}</td>
    <th>${item.firstName}</th>
    <td>${item.lastName}</td>
    <td>${item.Email}</td>
    <td>${item.age}</td>
    <td>${item.salary}</td>
</tr>`
    }
)
}
displayworks()


const filterWorkers = () =>{
    
    const lessThanOther = workers.filter(
        (item,index)=>{
            return item.salary >= 50000
        })
        
        console.log(lessThanOther);
        
}
// 
// a= accumulation
const sumSalary=()=>{
    const totalSalary=workers.reduce((
        (a,item)=> item.salary + a ),0)
    //      document.getElementById('totalSalary').innerHTML +=`₦{totalSalary}`;
    // };`
    salarySum.innerHTML += `₦${totalSalary}` 
         
}
 sumSalary()


 const searchInput = document.getElementById('search');
const searchEmployee = () => {
  const searchTerm = searchInput.value.toLowerCase().trim();

  if (searchTerm === '') {
    displayworks(workers);
    return;
  }

  const matchedWorkers = workers.filter((item) => {
    return (
      item.firstName.toLowerCase().includes(searchTerm) ||
      item.lastName.toLowerCase().includes(searchTerm) ||
      item.Email.toLowerCase().includes(searchTerm)
    );
  });

  displayworks(matchedWorkers);
};


filterWorkers()