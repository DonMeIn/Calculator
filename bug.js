"use strict"
const _MULTPLN = "UMN"
const _ADDTN = "ADD"
const _SUBSTN = "MIN"
const _DIVISN = "DEL"
let numbers = []
let whattodo = []
let currentValue = ''
let endSum = undefined


const answer = document.getElementById('answer')
const addition = document.getElementById('addition')
const substraction = document.getElementById('substraction')
const multiplication = document.getElementById('multiplication')
const division = document.getElementById('division')
const cancel = document.getElementById('Cancel')
const input = document.getElementById('input')
const number = {
    one: document.getElementById('1'),
    two: document.getElementById('2'),
    three: document.getElementById('3'),
    four: document.getElementById('4'),
    five: document.getElementById('5'),
    six: document.getElementById('6'),
    seven: document.getElementById('7'),
    eight: document.getElementById('8'),
    nine: document.getElementById('9'),
    zero: document.getElementById('0'),

}


addition.onclick = () => {
    debugger
    whattodo = [...whattodo, _ADDTN]
    numbers = [...numbers, currentValue]
    input.value = `${input.value}+`
    currentValue = ''
}
substraction.onclick = () => {
    whattodo = [...whattodo, _SUBSTN]
    numbers = [...numbers, currentValue]
    input.value = `${input.value}-`
    currentValue = ''

}
multiplication.onclick = () => {

    whattodo = [...whattodo, _MULTPLN]
    numbers = [...numbers, currentValue]
    input.value = `${input.value}*`
    currentValue = ''
}
division.onclick = () => {
    whattodo = [...whattodo, _DIVISN]
    numbers = [...numbers, currentValue]
    input.value = `${input.value}:`
    currentValue = ''

}
cancel.onclick = () => {
    input.value = ``
    whattodo = []
    numbers = []
    endSum = undefined
    currentValue = ''

}

number.one.onclick = () => {
    debugger
    input.value = `${input.value}${1}`
    currentValue = `${currentValue}${1}`

}
number.two.onclick = () => {
    input.value = `${input.value}${2}`
    currentValue = `${currentValue}${2}`
}
number.three.onclick = () => {
    input.value = `${input.value}${3}`
    currentValue = `${currentValue}${3}`
}
number.four.onclick = () => {
    input.value = `${input.value}${4}`
    currentValue = `${currentValue}${4}`
}
number.five.onclick = () => {
    input.value = `${input.value}${5}`
    currentValue = `${currentValue}${5}`
}
number.six.onclick = () => {
    input.value = `${input.value}${6}`
    currentValue = `${currentValue}${6}`
}
number.seven.onclick = () => {
    input.value = `${input.value}${7}`
    currentValue = `${currentValue}${7}`
}
number.eight.onclick = () => {
    input.value = `${input.value}${8}`
    currentValue = `${currentValue}${8}`
}
number.nine.onclick = () => {
    input.value = `${input.value}${9}`
    currentValue = `${currentValue}${9}`
}
number.zero.onclick = () => {
    input.value = `${input.value}${0}`
    currentValue = `${currentValue}${0}`

}
let addtn = (a, b) => {
    return (Number(a) + Number(b))
}
let substn = (a, b) => {
    return (Number(a) - Number(b))
}
let multpln = (a, b) => {
    return (Number(a) * Number(b))
}
let divisn = (a, b) => {
    return (Number(a) / Number(b))
}

answer.onclick = () => {
    numbers = [...numbers, currentValue]
    console.log(whattodo)
    console.log(numbers)
    for (let i = 0; i < whattodo.length;) {
        switch (whattodo[i]) {
            case _MULTPLN: {
                debugger
                let newnumber = multpln(numbers[i], numbers[i + 1])
                numbers.splice(i, 2, newnumber)
                whattodo.splice(i, 1)
                break
            }
            case _DIVISN: {
                let newnumber = divisn(numbers[i], numbers[i + 1])
                numbers.splice(i, 2, newnumber)
                whattodo.splice(i, 1)
                break
            }
            default: {
                i++
                break
            }
        }
    }
    console.log(whattodo)
    console.log(numbers)
    console.log((Number(0.5)))
    if (whattodo.length === 0) {
        endSum = numbers[0]
    }
    else whattodo.forEach((itm, i) => {
        switch (itm) {
            case _ADDTN: {
                endSum = endSum !== undefined ? addtn(endSum, numbers[i + 1]) :
                    addtn(numbers[i], numbers[i + 1])
                break
            }
            case _SUBSTN: {
                endSum = endSum !== undefined ? substn(endSum, numbers[i + 1]) :
                    substn(numbers[i], numbers[i + 1])
                break
            }
        }

    })
    input.value = `${endSum}`
    currentValue = endSum
    numbers = []
    whattodo = []
    console.log(whattodo)
    console.log(numbers)
    console.log(endSum)
}