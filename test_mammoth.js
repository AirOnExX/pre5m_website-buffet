const fs = require('fs');
const mammoth = require('mammoth');

mammoth.convertToHtml({ path: 'assets/preise_buffet.docx' })
    .then(function (result) {
        var html = result.value;
        console.log("HTML:", html);
    })
    .done();
