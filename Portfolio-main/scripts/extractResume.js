const fs = require('fs')
const path = require('path')
const pdfModule = require('pdf-parse')
let pdfFn = null
if (typeof pdfModule === 'function') pdfFn = pdfModule
else if (pdfModule && typeof pdfModule.default === 'function') pdfFn = pdfModule.default
else if (pdfModule && typeof pdfModule.pdf === 'function') pdfFn = pdfModule.pdf
else if (pdfModule && typeof pdfModule.PDFParse === 'function') {
  pdfFn = (buffer) => {
    const parser = new pdfModule.PDFParse(buffer)
    return parser.parse()
  }
} else {
  console.error('Unexpected pdf-parse export shape:', Object.keys(pdfModule || {}))
  process.exit(1)
}

const resumePath = path.join(__dirname, '..', 'public', 'SwethaModalaResume.pdf')
const outPath = path.join(__dirname, '..', 'resume_text.txt')

const dataBuffer = fs.readFileSync(resumePath)

pdfFn(dataBuffer).then(function(data) {
  fs.writeFileSync(outPath, data.text)
  console.log('Extracted resume text to', outPath)
}).catch(err => {
  console.error('Failed to extract PDF:', err)
  process.exit(1)
})
