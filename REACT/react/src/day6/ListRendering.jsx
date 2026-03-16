// import { memo } from 'react';

const ListRendering = () => {

    let Numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    let Student = ["aa", "bb", "cc", "dd", "ee"];

    let person =  [
            {name: "John", age: 25},
            {name: "Jane", age: 22},
            {name: "Jim", age: 27} 
          ]


        let studentObjects = [
         
              {
            fullname : "bibek",
            makrs : {
                math : 90,
                science : 85
            },
            address : ["ktm", "lalitpur"]
        },

            {
            fullname : "ram",
            makrs : {
                math : 40,
                science : 90,
            },
            address : ["Jhapa", "BKT"]
        },
        
    {
            fullname : "Sibek",
            makrs : {
                math : 70,
                science : 25
            },
            address : ["ktm", "lalitpur"]
        },
         ]
  return (
    <div>

        <h1>List Rendering </h1>

        {Numbers.map((ele, index) => {
            return (
                <div key={index}>
                    <b>Index: {index}. Element: {ele}</b>
                </div>
            );
        })}


        <h2>Student Names</h2>
        {Student.map((ele, index) => {
            return (
                <div key={index}>
                    <b>Index: {index}. Element: {ele}</b>
                </div>
            );
        })}

        <h2>Person Details</h2>
        
        {person.map(({name,age}, index) => {

            
            return (
                <div key={`${name}-${index}`}>

                    
                    <b>Index: {index}. Name: {name}, Age: {age}</b>
            
                    
                </div>

                
            );
        })}


{

studentObjects.map(({fullname, makrs, address}, index) => {
    return (
        <div key={`${fullname}-${index}`}>
            <h3>Student {index}</h3>

            <p><b>Full Name:</b> {fullname}</p>

            <p><b>Marks:</b> Math: {makrs.math}, Science: {makrs.science}</p>
            
            <p><b>Address:</b> {address.join(", ")}</p>
        </div>
    );

})}

    </div>
  );
};

export default ListRendering;