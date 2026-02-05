// function PrintPattern(n){
//     let counter=1;
//     for(let i=0;i<n;i++){
//     let str=" ";
//     for(let j=0;j<n;j++){
//         str=str+counter+" ";
        
//     }
//     counter++;
//     console.log(str);
// }
// }


// q2

// function PrintPattern(n){
//     for(let i=0;i<n;i++){
//         let counter=1;
//     let str=" ";
//     for(let j=0;j<n;j++){
//         str=str+counter++ +" ";
        
//     }

//     counter++;  console.log(str);
// }
// }


function PrintPattern(n){
    for(let i=0;i<n;i++){
    let str=" ";
    for(let j=0;j<n;j++){
        str=str+(j%2) +" ";
    }
    console.log(str);
}
}


PrintPattern(5);

// ! 2nd method    foronly node 
//?  process.stdout.write()==> this will give you o/p at same line no changes their line 
     
// function PrintPattern(n){
//     for(let i=0;i<n;i++){
//     for(let j=0;j<n;j++){
//         process.stdout.write("x ")
//     }
//     console.log();
// }
// }
//* PrintPattern(5);