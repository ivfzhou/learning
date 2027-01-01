let pElements = window.document.getElementsByTagName('p')
if (pElements.length <= 0) {
    window.console.log('no p elements found')
    exit(1)
}
let firstPElement = pElements.item(0)
firstPElement.innerText = firstPElement.innerText + '. and JavaScript modify here.'
window.console.log('run finished')
