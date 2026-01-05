let prevMinute = null;

let rectW = 400;
let rectH = 300;
let rectX, rectY;
let borderWidth = 20;

function setup() {
    createCanvas(900, 420);
    colorMode(HSB, 360, 100, 100);
    rectX = width / 2 - rectW / 2;
    rectY = height / 2 - rectH / 2;
}

function draw() {
    let h = hour() % 12;
    let m = minute();
    let s = second();
    
    if (prevMinute === null) {
        prevMinute = m;
    }
    if (m !== prevMinute) {
        console.log("minute:", m);
        prevMinute = m;
    }
    prevMinute = m;
    
    let hourHue = 280;
    let minuteHue = 240;
    let secondHue = 200;
    
    background(0, 0, 95);
    
    drawHourBorder(h, hourHue);
    
    stroke(minuteHue, 100, 100);
    strokeWeight(2);
    noFill();
    rect(rectX, rectY, rectW, rectH);
    
    drawMinuteBoxes(m, minuteHue);
    drawSecondTicks(s, secondHue);
}

function drawHourBorder(h, hourHue) {
    let inX = rectX + borderWidth;
    let inY = rectY + borderWidth;
    let inW = rectW - borderWidth * 2;
    let inH = rectH - borderWidth * 2;
    
    let fillingNum = (h === 0) ? 12 : h;
    
    noStroke();
    
    for (let i = 0; i < 3; i++) {
        if (i < fillingNum) {
            let x = inX + (inW / 3) * i;
            let w = inW / 3;
            fill(hourHue, 100, 100);
            stroke(0, 0, 20);
            strokeWeight(1);
            rect(x, rectY, w, borderWidth);
        }
    }
    
    for (let i = 0; i < 3; i++) {
        if (i + 3 < fillingNum) {
            let y = inY + (inH / 3) * i;
            let h_section = inH / 3;
            fill(hourHue, 100, 100);
            stroke(0, 0, 20);
            strokeWeight(1);
            rect(rectX + rectW - borderWidth, y, borderWidth, h_section);
        }
    }
    
    for (let i = 0; i < 3; i++) {
        if (i + 6 < fillingNum) {
            let x = inX + (inW / 3) * i;
            let w = inW / 3;
            fill(hourHue, 100, 100);
            stroke(0, 0, 20);
            strokeWeight(1);
            rect(x, rectY + rectH - borderWidth, w, borderWidth);
        }
    }
    
    for (let i = 0; i < 3; i++) {
        if (i + 9 < fillingNum) {
            let y = inY + (inH / 3) * i;
            let h_section = inH / 3;
            fill(hourHue, 100, 100);
            stroke(0, 0, 20);
            strokeWeight(1);
            rect(rectX, y, borderWidth, h_section);
        }
    }
}

function drawMinuteBoxes(m, hue) {
    let padding = borderWidth + 10;
    let boxW = (rectW - padding * 2) / 10;
    let boxH = (rectH - padding * 2) / 6;
    let startX = rectX + padding;
    let startY = rectY + padding;
    
    for (let i = 0; i < 60; i++) {
        let col = i % 10;
        let row = floor(i / 10);
        let x = startX + col * boxW;
        let y = startY + row * boxH;
        
        if (i <= m) {
            fill(hue, 100, 100);
            noStroke();
            rect(x, y, boxW - 2, boxH - 2);
        } else {
            noFill();
            stroke(hue, 30, 50);
            strokeWeight(0.5);
            rect(x, y, boxW - 2, boxH - 2);
        }
    }
}

function drawSecondTicks(s, hue) {
    let tickLength = 8;
    let tickOffset = 12;
    let offset = 15;
    
    stroke(hue, 100, 100);
    strokeWeight(2);
    
    for (let i = 0; i < 20; i++) {
        if (i <= s) {
            let x = rectX + offset + (rectW - offset * 2) * (i / 19);
            line(x, rectY - tickOffset, x, rectY - tickOffset - tickLength);
        }
    }
    
    for (let i = 0; i < 20; i++) {
        if (i + 20 <= s) {
            let y = rectY + offset + (rectH - offset * 2) * (i / 19);
            line(rectX - tickOffset, y, rectX - tickOffset - tickLength, y);
        }
    }
    
    for (let i = 0; i < 20; i++) {
        if (i + 40 <= s) {
            let x = rectX + offset + (rectW - offset * 2) * (i / 19);
            line(x, rectY + rectH + tickOffset, x, rectY + rectH + tickOffset + tickLength);
        }
    }
}
