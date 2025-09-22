const begin = document.querySelector('#sortBegin');
const help = document.querySelector('.right button');
const helpBox = document.querySelector('#helpBox')
const userInput = document.querySelector('#array') 
const outputSect = document.getElementsByClassName("outputSect")[0]
const algoType = document.querySelector('#algoType');
const appearence = document.querySelector(".btnRight")
const refreshBtn = document.getElementById("refresh")
const homeLink = document.querySelector("#home")
const main = document.querySelector("main")
const helpIcon = document.querySelector("#helpIcon")
console.log(help)
let divs = []
// let values = []

// Add this once — globally

helpIcon.addEventListener("click",(e)=>{
    e.preventDefault()
    e.stopPropagation();  
    // const helpBox = e.currentTarget.nextElementSibling; // This gets the <help p>
    helpBox.classList.toggle("hidden")
    })
    // Hide help box if clicked outside
document.body.addEventListener("click", (e) => {
    if (!helpIcon.contains(e.target) && !helpBox.contains(e.target)) {
      helpBox.classList.add("hidden");
    }
  });

help.addEventListener("click",(e)=>{
    e.preventDefault()
    e.stopPropagation();  
    // const helpBox = e.currentTarget.nextElementSibling; // This gets the <help p>
    helpBox.classList.toggle("hidden")
    })

// Hide help box if clicked outside
document.body.addEventListener("click", (e) => {
    if (!help.contains(e.target) && !helpBox.contains(e.target)) {
      helpBox.classList.add("hidden");
    }
  });
 

homeLink.addEventListener("click",(e)=>{
    e.preventDefault()
    location.reload()
})
begin.addEventListener('click',(e)=>{
    e.preventDefault()
    const valuesR = userInput.value
    const algo = algoType.value

    let values = (valuesR.split(",").map(val => parseInt(val)));

    if(algo !== "" & valuesR !== ""){
        if(algo === "selection"){
            selectionSort(values)
        }
        else if(algo === "bubble"){
            bubbleSort(values)
        }
        else if(algo === "merge"){
            mergeSort(values)
        }
        else if(algo === "quick"){
            quickSort(values)
        }
        else if(algo === "insertion"){
            insertionSort(values)
        }
        // console.log(`value: ${values}, algo: ${algo}`)
        appearence.classList.remove("hidden")
        // console.log(values)
    }
})

refreshBtn.addEventListener('click',(e)=>{
    refresh()
})

// Sorting Algorithms

const selectionSort = (arr) => {
    let a = [...arr];
    for (let i = 0; i < a.length; i++) {
        let minIdx = i;
        for (let j = i + 1; j < a.length; j++) {
            if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx !== i) {
            [a[i], a[minIdx]] = [a[minIdx], a[i]];
        }
    }
    display(a, "Selection Sort");
    console.log(a)
};

const insertionSort = (arr) => {
    let a = [...arr];
    for (let i = 1; i < a.length; i++) {
        let key = a[i];
        let j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
    display(a, "Insertion Sort");
};

const bubbleSort = (arr) => {
    let a = [...arr];
    for (let i = 0; i < a.length - 1; i++) {
        for (let j = 0; j < a.length - i - 1; j++) {
            if (a[j] > a[j + 1]) {
                [a[j], a[j + 1]] = [a[j + 1], a[j]];
            }
        }
    }
    display(a, "Bubble Sort");
};

const mergeSort = (arr) => {
    const merge = (left, right) => {
        let result = [], i = 0, j = 0;
        while (i < left.length && j < right.length) {
            if (left[i] < right[j]) {
                result.push(left[i++]);
            } else {
                result.push(right[j++]);
            }
        }
        return result.concat(left.slice(i)).concat(right.slice(j));
    };

    const divide = (array) => {
        if (array.length <= 1) return array;
        const mid = Math.floor(array.length / 2);
        const left = divide(array.slice(0, mid));
        const right = divide(array.slice(mid));
        return merge(left, right);
    };

    let sorted = divide([...arr]);
    display(sorted, "Merge Sort");
};

const quickSort = (arr) => {
    const quick = (array) => {
        if (array.length <= 1) return array;
        const pivot = array[array.length - 1];
        const left = [], right = [];
        for (let i = 0; i < array.length - 1; i++) {
            if (array[i] < pivot) left.push(array[i]);
            else right.push(array[i]);
        }
        return [...quick(left), pivot, ...quick(right)];
    };

    let sorted = quick([...arr]);
    display(sorted, "Quick Sort");
};

// // for refreshing all divs by clearing outputSect inner HTML
// const refresh = () =>{
//     if(div !== null){
//         outputSect.innerHTML = ""
//         userInput.value = ""
//         algoType.value = ""
//         appearence.classList.add("hidden")
//         div = null;
//     }

// }

const refresh = () =>{
    
    divs.forEach(div=>{
        div.remove()
    })
    // outputSect.innerHTML = ""
    userInput.value = ""
    algoType.value = ""
    appearence.classList.add("hidden")
    divs = [];
    

}
const display = (result, name) => {
    if (!outputSect) return;

    const div = document.createElement('div');
    div.classList.add("pWrapper");
    outputSect.prepend(div);

    const pOutput = document.createElement('p');
    pOutput.classList.add("outputTitle");
    pOutput.innerText = `Sorted output (${name}):`;
    div.prepend(pOutput);

    const pValues = document.createElement('p');
    pValues.classList.add("output");
    pValues.textContent = result; // safer than innerHTML
    div.append(pValues);

    divs.push(div)



};
