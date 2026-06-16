import data from '../data.json' with { type: 'json' };

console.log(data)

document.getElementById('summary').innerHTML = `
    <p class="summary-text">Summary</p>
        ${data.map((item) => {
            const category = item.category
            return `
                <div class="summary-category ${category.toLowerCase()}">
                    <p class="${category.toLowerCase()}-text summary-category-text">
                    <img class="summary-category-icon" src="${item.icon}" alt="${category} icon">
                    ${category}
                    </p>
                    <p class="summary-category-score">${item.score} <span>/ 100</span></p>
                </div>
            `
        }).join('')}  
      <button class="continue-btn">Continue</button>
`