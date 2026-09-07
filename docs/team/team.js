const img0 = document.getElementById('img0')

// const btn0 = document.getElementById('btn1')

let index1 = 0;
const iotea = [
    // "certificate.png",
    "survey_team.jpg",
    "survey_solo.jpg",
    "device_screen.png",
    "device.png"
]

/**
 * Update the current slide
 */
function nextImg() {
    index1 = (index1 + 1) % iotea.length;
    img0.src = "Iotea/" + iotea[index1];
    img0.alt = iotea[index1];
}


function prevImg() {
    index1 = (index1 - 1);
    if (index1 < 0) index1 = iotea.length - 1;
    img0.src = "Iotea/" + iotea[index1];
    img0.alt = iotea[index1];
}