 const timer = document.getElementById('timer-1');
 const labels = document.querySelectorAll('.value')




class CountdownTimer {
  constructor({ selector, targetDate }) {
    this.selector = selector;
    this.targetDate = targetDate;
  }
}

const date = new CountdownTimer({
  selector: '#timer-1',
  targetDate: new Date('Aug 31, 2025'),
});

function update() {
    const now = new Date()
    const time = date.targetDate - now;

    if (time <= 0) {
    clearInterval(timerId);
    labels.forEach(label => label.textContent = '00');
    console.log('Час вийшов');
    return;
  }

const days = Math.floor(time / (1000 * 60 * 60 * 24));
const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
const secs = Math.floor((time % (1000 * 60)) / 1000);


 labels[0].textContent = String(days).padStart(2, '0');
  labels[1].textContent = String(hours).padStart(2, '0');
  labels[2].textContent = String(mins).padStart(2, '0');
  labels[3].textContent = String(secs).padStart(2, '0');


}

 
 const timerId = setInterval(update, 1000);
  update();



 