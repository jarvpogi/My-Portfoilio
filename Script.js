const container = document.querySelector('.testimonial-container');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

const scrollStep = 340; // card width + gap

nextBtn.addEventListener('click', () => {
  container.scrollBy({ left: scrollStep, behavior: 'smooth' });
});

prevBtn.addEventListener('click', () => {
  container.scrollBy({ left: -scrollStep, behavior: 'smooth' });
});


document.addEventListener('DOMContentLoaded', function () {
  const ctx = document.getElementById('myChart').getContext('2d');

  const myChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels:['red', 'blue', 'yellow', 'green', 'purple', 'orange'],
      datasets: [{
        label:'# of votes',
        backgroundColor: [
          'rgba(255, 99, 132, 0.2)',
          'rgba(255, 162, 235, 0.2)',
          'rgba(255, 206, 86, 0.2)',
          'rgba(75, 192, 192, 0.2)',
          'rgba(153, 102, 255, 0.2)',
          'rgba(255, 159, 64, 0.2)'
        ],

        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
});
