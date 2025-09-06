let imgBox = document.getElementById('imgBox');
let qrImage = document.getElementById('qrImage');
let qrText = document.getElementById('qrText');
let downloadBtn = document.getElementById('downloadBtn');

function generateQR() {
    if (qrText.value.length > 0) {
        let qrURL = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" 
                     + encodeURIComponent(qrText.value);
        qrImage.src = qrURL;
        imgBox.classList.add('show-img');

        // Show download button
        downloadBtn.style.display = "block";
        downloadBtn.onclick = function() {
            let link = document.createElement("a");
            link.href = qrURL;
            link.download = "QRCode.png";
            link.click();
        }
    } else {
        alert("Please enter text or URL!");
    }
}

qrText.addEventListener("keydown", function(e){
    if (event.key === "Enter") {
        generateQR()
    }
})