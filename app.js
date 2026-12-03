const arr = [9, 16, 25, 84, 7, 6];

function res (massiv, fn) {
    let newarr = []
    for (let element of massiv) {
        fn(element);
        if (i(element)!= true) {
        newarr.push(element);
        }
    }
    return massiv;
}


function del (num) {
    return num <= 80;
}

let result = res(arr, 9)
console.log(result);
