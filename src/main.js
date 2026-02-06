import { latinToBali } from './aksara.js'

const input = document.getElementById('input')
const output = document.getElementById('output')

input.addEventListener('input', () => {
  output.textContent = latinToBali(input.value)
})