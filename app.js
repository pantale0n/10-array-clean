const arr = [9, 16, 25, 84, 7, 6];

function del (massiv) {
    let newarr = []
    for (let element of massiv) {
        if (element > 6) {
            newarr.push(element);
        }
    }
    return newarr;
}

function res (del, massiv) {
    return del(massiv);
}

let result = res(del, arr)
console.log(result);