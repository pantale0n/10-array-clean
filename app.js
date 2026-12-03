const arr = [9, 16, 25, 84, 7, 6];

function res (massiv, fn) {
    let newarr = []
    for (let element of massiv) {
        if (!fn(element)) {
        newarr.push(element);
        }
    }
    return newarr;
}


function del (num) {
    return num <= 80;
}

let result = res(arr, del);
console.log(result);
