const arr = [9, 16, 25, 84, 7, 13];

function del (massiv) {
    let newarr = []
    for (let element of massiv) {
        if (element > 12) {
            newarr.push(element);
        }
    }
    return newarr;
}

console.log(del(arr));